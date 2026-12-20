// ===================================
// MAIN APPLICATION MODULE
// Connects the draw logic to the interface
// ===================================

import { Validator } from '../validation.js';
import { DataManager } from '../data-manager.js';
import { ExcelReader } from '../excel-reader.js';
import { $ } from './dom.js';
import { t, setLocale, translateDocument } from './i18n.js';
import { Router } from './router.js';
import { DrawView } from './views/draw-view.js';
import { WinnersView, EmployeesView } from './views/people-views.js';
import { showToast } from './components/toast.js';
import { confirmDialog } from './components/confirm-dialog.js';

const LOCALES = { english: 'en', arabic: 'ar' };

class DrawWinnerApp {

    constructor() {
        this.dataManager = new DataManager();
        this.isDrawing = false;
        this.isLoading = false;
        this.uploadError = null;
        this.fileName = '';
        this.skipped = 0;
        this.hasUnexportedWinners = false;

        this.fileInput = $('#excelFile');
        this.drawView = new DrawView();
        this.winnersView = new WinnersView();
        this.employeesView = new EmployeesView();
        this.router = new Router(() => this.render());

        this.attachEventListeners();

        // Browsers may restore the language choice when the page is refreshed.
        this.handleLanguageChange($('input[name="language"]:checked').value);
    }

    attachEventListeners() {
        this.fileInput.addEventListener('change', () => {
            const [file] = this.fileInput.files;
            if (file) this.handleFileUpload(file);
        });
        this.drawView.setupDragAndDrop((file) => this.handleFileUpload(file));

        $('#drawButton').addEventListener('click', () => this.handleDraw());

        const actions = {
            replace: () => this.fileInput.click(),
            reset: () => this.handleReset(),
            export: () => this.handleExport()
        };
        for (const button of document.querySelectorAll('[data-action]')) {
            button.addEventListener('click', actions[button.dataset.action]);
        }

        for (const radio of document.querySelectorAll('input[name="language"]')) {
            radio.addEventListener('change', () => this.handleLanguageChange(radio.value));
        }

        // Nothing is saved between visits, so closing the page would lose the results.
        addEventListener('beforeunload', (event) => {
            if (this.hasUnexportedWinners) event.preventDefault();
        });
    }

    getState() {
        return {
            total: this.dataManager.getTotalCount(),
            remaining: this.dataManager.getRemainingCount(),
            employees: this.dataManager.getEmployees(),
            winners: this.dataManager.getWinners(),
            isDrawing: this.isDrawing,
            isLoading: this.isLoading,
            uploadError: this.uploadError,
            fileName: this.fileName,
            skipped: this.skipped
        };
    }

    render() {
        const state = this.getState();
        const hasData = this.dataManager.hasData();
        const { current } = this.router;

        this.drawView.render(state);
        if (current === 'winners') this.winnersView.render(state);
        if (current === 'employees') this.employeesView.render(state);

        $('#presentButton').hidden = !hasData || current !== 'draw';
        $('#navWinners').textContent = state.winners.length || '';
        $('#navEmployees').textContent = state.total || '';

        for (const button of document.querySelectorAll('[data-action]')) {
            button.disabled = this.isDrawing
                || (button.dataset.action === 'export' && state.winners.length === 0);
        }
    }

    async handleFileUpload(file) {
        if (this.isDrawing || this.isLoading || this.drawView.isPresenting) return;

        this.uploadError = null;
        this.isLoading = true;
        this.render();

        try {
            const result = await this.readEmployees(file);

            if (result.error) {
                this.showUploadError(result.error);
                return;
            }

            if (this.dataManager.getWinnersCount() > 0 && !await this.confirmReplace(file.name)) {
                return;
            }

            this.loadList(file.name, result);

        } catch (error) {
            console.error('File upload error:', error);
            this.showUploadError(t('error.read'));
        } finally {
            this.isLoading = false;
            // Cleared so that choosing the same file again still counts as a change.
            this.fileInput.value = '';
            this.render();
        }
    }

    /** Returns the valid employees and how many rows were left out, or a message to show. */
    async readEmployees(file) {
        const validation = Validator.validateFile(file);
        if (!validation.valid) return { error: t(`error.${validation.code}`) };

        if (typeof XLSX === 'undefined') return { error: t('error.reader') };

        const rawData = await ExcelReader.readFile(file);

        const dataValidation = Validator.validateData(rawData);
        if (!dataValidation.valid) {
            return { error: t(`error.${dataValidation.code}`, { columns: dataValidation.columns?.join(', ') }) };
        }

        const employees = Validator.normalizeData(rawData);
        if (employees.length === 0) return { error: t('error.noRecords') };

        return { employees, skipped: rawData.length - employees.length };
    }

    /** With no list yet the message belongs on the upload ticket; otherwise it floats. */
    showUploadError(message) {
        if (this.dataManager.hasData() || this.router.current !== 'draw') {
            showToast(message, 'error');
        } else {
            this.uploadError = message;
        }
    }

    confirmReplace(fileName) {
        return confirmDialog({
            title: t('dialog.replace.title'),
            body: t('dialog.replace.body', { file: fileName, count: this.dataManager.getWinnersCount() }),
            confirm: t('dialog.replace.confirm')
        });
    }

    loadList(fileName, { employees, skipped }) {
        this.dataManager.loadEmployees(employees);
        this.startOver(fileName, skipped);

        const loaded = t('list.loaded', { count: employees.length });
        if (skipped > 0) showToast(`${loaded}. ${t('list.skipped', { count: skipped })}`, 'warning');
        else showToast(loaded, 'success');
    }

    startOver(fileName = '', skipped = 0) {
        this.fileName = fileName;
        this.skipped = skipped;
        this.hasUnexportedWinners = false;
        this.drawView.clearAnnouncement();
        this.winnersView.resetTable();
        this.employeesView.resetTable();
    }

    async handleDraw() {
        if (this.isDrawing || !this.dataManager.canDraw()) return;

        this.isDrawing = true;
        this.dataManager.lock();
        this.drawView.clearAnnouncement();
        this.render();

        let winner = null;

        try {
            await this.drawView.roll(this.dataManager.getEmployees(), this.dataManager.getWinnersCount() + 1);
            winner = this.dataManager.drawWinner();
            this.hasUnexportedWinners = true;
        } catch (error) {
            console.error('Draw error:', error);
            showToast(t('error.draw'), 'error');
        } finally {
            this.isDrawing = false;
            this.dataManager.unlock();
            this.render();
        }

        if (winner) this.drawView.reveal(winner, this.dataManager.getWinnersCount());
    }

    async handleReset() {
        const confirmed = await confirmDialog({
            title: t('dialog.reset.title'),
            body: t('dialog.reset.body'),
            confirm: t('dialog.reset.confirm')
        });
        if (!confirmed) return;

        this.dataManager.reset();
        this.startOver();
        this.render();
        this.fileInput.focus();

        showToast(t('toast.reset'), 'info');
    }

    handleExport() {
        if (this.dataManager.getWinnersCount() === 0) {
            showToast(t('error.noWinners'), 'warning');
            return;
        }

        try {
            ExcelReader.createExcelFromWinners(this.dataManager.exportWinners());
            this.hasUnexportedWinners = false;
            showToast(t('toast.exported'), 'success');
        } catch (error) {
            console.error('Export error:', error);
            showToast(t('error.export'), 'error');
        }
    }

    handleLanguageChange(language) {
        const locale = LOCALES[language];
        setLocale(locale);
        document.documentElement.lang = locale;
        document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';

        // An error already on screen was written in the previous language.
        this.uploadError = null;
        this.winnersView.changeLanguage();
        this.employeesView.changeLanguage();
        translateDocument();
        this.router.show();
    }
}

new DrawWinnerApp();

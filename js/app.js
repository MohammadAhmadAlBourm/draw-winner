// ===================================
// MAIN APPLICATION MODULE
// Orchestrates all application logic
// ===================================

import { UI } from '../ui.js';
import { Validator } from '../validation.js';
import { DataManager } from '../data-manager.js';
import { ExcelReader } from '../excel-reader.js';

class DrawWinnerApp {
    
    constructor() {
        this.dataManager = new DataManager();
        this.currentLanguage = 'english';
        this.isDrawing = false;
        
        this.initializeElements();
        this.attachEventListeners();
        this.initializeUI();
    }
    
    initializeElements() {
        this.elements = {
            fileInput: document.getElementById('excelFile'),
            uploadArea: document.getElementById('uploadArea'),
            drawButton: document.getElementById('drawButton'),
            resetButton: document.getElementById('resetButton'),
            exportButton: document.getElementById('exportButton'),
            langEnglish: document.getElementById('langEnglish'),
            langArabic: document.getElementById('langArabic')
        };
    }
    
    attachEventListeners() {
        this.elements.fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.handleFileUpload(e.target.files[0]);
            }
        });
        
        UI.setupDragAndDrop(
            this.elements.uploadArea,
            this.elements.fileInput,
            (file) => this.handleFileUpload(file)
        );
        
        this.elements.drawButton.addEventListener('click', () => {
            this.handleDraw();
        });
        
        this.elements.resetButton.addEventListener('click', () => {
            this.handleReset();
        });
        
        this.elements.exportButton.addEventListener('click', () => {
            this.handleExport();
        });
        
        this.elements.langEnglish.addEventListener('change', () => {
            this.handleLanguageChange('english');
        });
        
        this.elements.langArabic.addEventListener('change', () => {
            this.handleLanguageChange('arabic');
        });
    }
    
    initializeUI() {
        UI.updateStats(0, 0, 0);
        UI.displayEmployeesList([], this.currentLanguage);
        UI.displayWinnersList([], this.currentLanguage);
        UI.updateDrawButton(false);
        UI.updateActionButtons(false);
    }
    
    async handleFileUpload(file) {
        const validation = Validator.validateFile(file);
        
        if (!validation.valid) {
            UI.showToast(validation.error, 'error');
            this.elements.fileInput.value = '';
            return;
        }
        
        try {
            UI.showLoading(true);
            
            const rawData = await ExcelReader.readFile(file);
            
            const dataValidation = Validator.validateData(rawData);
            if (!dataValidation.valid) {
                UI.showToast(dataValidation.error, 'error');
                this.elements.fileInput.value = '';
                return;
            }
            
            const normalizedData = Validator.normalizeData(rawData);
            
            if (normalizedData.length === 0) {
                UI.showToast('No valid employee records found in the file', 'error');
                this.elements.fileInput.value = '';
                return;
            }
            
            this.dataManager.loadEmployees(normalizedData);
            
            this.updateUIAfterLoad(file.name);
            
            UI.showToast(`Successfully loaded ${normalizedData.length} employees`, 'success');
            
        } catch (error) {
            console.error('File upload error:', error);
            UI.showToast('Failed to read Excel file. Please check the file format.', 'error');
            this.elements.fileInput.value = '';
        } finally {
            UI.showLoading(false);
        }
    }
    
    updateUIAfterLoad(fileName) {
        const total = this.dataManager.getTotalCount();
        const remaining = this.dataManager.getRemainingCount();
        const winners = this.dataManager.getWinnersCount();
        
        UI.updateStats(total, remaining, winners);
        UI.displayFileInfo(fileName, total);
        UI.displayEmployeesList(this.dataManager.getEmployees(), this.currentLanguage);
        UI.displayWinnersList(this.dataManager.getWinners(), this.currentLanguage);
        UI.updateDrawButton(this.dataManager.canDraw());
        UI.updateActionButtons(this.dataManager.hasData());
        UI.clearWinnerDisplay();
    }
    
    async handleDraw() {
        if (this.isDrawing || !this.dataManager.canDraw()) {
            return;
        }
        
        this.isDrawing = true;
        this.dataManager.lock();
        UI.updateDrawButton(false);
        
        try {
            await this.animateDrawing();
            
            const winner = this.dataManager.drawWinner();
            
            this.updateUIAfterDraw(winner);
            
            UI.showToast(`Winner selected: ${this.currentLanguage === 'arabic' ? winner.nameAr : winner.nameEn}`, 'success');
            
        } catch (error) {
            console.error('Draw error:', error);
            UI.showToast(error.message || 'Failed to draw winner', 'error');
        } finally {
            this.isDrawing = false;
            this.dataManager.unlock();
            UI.updateDrawButton(this.dataManager.canDraw());
        }
    }
    
    async animateDrawing() {
        const button = this.elements.drawButton;
        const originalText = button.querySelector('.button-text').textContent;
        
        const messages = ['Shuffling...', 'Randomizing...', 'Selecting...'];
        
        for (let i = 0; i < messages.length; i++) {
            await this.sleep(400);
            button.querySelector('.button-text').textContent = messages[i];
        }
        
        await this.sleep(400);
        button.querySelector('.button-text').textContent = originalText;
    }
    
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    updateUIAfterDraw(winner) {
        const total = this.dataManager.getTotalCount();
        const remaining = this.dataManager.getRemainingCount();
        const winners = this.dataManager.getWinnersCount();
        
        UI.updateStats(total, remaining, winners);
        UI.displayWinner(winner, this.currentLanguage);
        UI.displayEmployeesList(this.dataManager.getEmployees(), this.currentLanguage);
        UI.displayWinnersList(this.dataManager.getWinners(), this.currentLanguage);
        UI.updateActionButtons(this.dataManager.hasData());
    }
    
    handleReset() {
        if (!confirm('Are you sure you want to reset? This will clear all winners and employee data.')) {
            return;
        }
        
        this.dataManager.reset();
        this.elements.fileInput.value = '';
        
        this.initializeUI();
        
        const fileInfo = document.getElementById('fileInfo');
        fileInfo.classList.remove('show');
        
        UI.showToast('Application reset successfully', 'info');
    }
    
    handleExport() {
        if (this.dataManager.getWinnersCount() === 0) {
            UI.showToast('No winners to export', 'warning');
            return;
        }
        
        try {
            const winnersData = this.dataManager.exportWinners();
            ExcelReader.createExcelFromWinners(winnersData);
            
            UI.showToast('Winners exported successfully', 'success');
            
        } catch (error) {
            console.error('Export error:', error);
            UI.showToast('Failed to export winners', 'error');
        }
    }
    
    handleLanguageChange(language) {
        this.currentLanguage = language;
        
        UI.setDirection(language);
        
        if (this.dataManager.hasData()) {
            UI.displayEmployeesList(this.dataManager.getEmployees(), this.currentLanguage);
            UI.displayWinnersList(this.dataManager.getWinners(), this.currentLanguage);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new DrawWinnerApp();
});

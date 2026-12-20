// ===================================
// DATA MANAGEMENT MODULE
// Handles employee list and winner state
// ===================================

export class DataManager {
    
    constructor() {
        this.employees = [];
        this.winners = [];
        this.totalCount = 0;
        this.isLocked = false;
    }
    
    loadEmployees(data) {
        this.employees = [...data];
        this.totalCount = data.length;
        this.winners = [];
        this.isLocked = false;
    }
    
    drawWinner() {
        if (this.employees.length === 0) {
            throw new Error('No employees available to draw');
        }
        
        const randomIndex = this.getSecureRandomIndex(this.employees.length);
        const winner = this.employees[randomIndex];
        
        this.employees.splice(randomIndex, 1);
        this.winners.push(winner);
        
        return winner;
    }
    
    getSecureRandomIndex(max) {
        if (max <= 0) return 0;
        
        const array = new Uint32Array(1);
        window.crypto.getRandomValues(array);
        
        return array[0] % max;
    }
    
    getRemainingCount() {
        return this.employees.length;
    }
    
    getTotalCount() {
        return this.totalCount;
    }
    
    getWinnersCount() {
        return this.winners.length;
    }
    
    getEmployees() {
        return [...this.employees];
    }
    
    getWinners() {
        return [...this.winners];
    }
    
    canDraw() {
        return this.employees.length > 0 && !this.isLocked;
    }
    
    reset() {
        this.employees = [];
        this.winners = [];
        this.totalCount = 0;
        this.isLocked = false;
    }
    
    hasData() {
        return this.totalCount > 0 || this.winners.length > 0;
    }
    
    lock() {
        this.isLocked = true;
    }
    
    unlock() {
        this.isLocked = false;
    }
    
    exportWinners() {
        return {
            exportDate: new Date().toISOString(),
            totalDrawn: this.winners.length,
            totalEmployees: this.totalCount,
            winners: this.winners.map((winner, index) => ({
                rank: index + 1,
                id: winner.id,
                nameEnglish: winner.nameEn,
                nameArabic: winner.nameAr
            }))
        };
    }
}

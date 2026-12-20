// ===================================
// VALIDATION MODULE
// Handles file and data validation
// ===================================

export class Validator {
    
    static VALID_FILE_TYPES = [
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel',
        'text/csv'
    ];
    
    static VALID_EXTENSIONS = ['.xlsx', '.xls', '.csv'];
    
    // Accepted header names for each required field (documented in README.md)
    static COLUMN_NAMES = {
        id: ['id', 'ID', 'Employee ID'],
        nameAr: ['nameAr', 'Arabic Name', 'Name_AR'],
        nameEn: ['nameEn', 'English Name', 'Name_EN']
    };
    
    static validateFile(file) {
        if (!file) {
            return { valid: false, code: 'noFile', error: 'No file selected' };
        }
        
        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        
        if (!this.VALID_EXTENSIONS.includes(fileExtension)) {
            return {
                valid: false,
                code: 'fileType',
                error: `Invalid file type. Please upload ${this.VALID_EXTENSIONS.join(', ')} files only.`
            };
        }
        
        if (file.size > 10 * 1024 * 1024) {
            return {
                valid: false,
                code: 'fileSize',
                error: 'File size must be less than 10MB'
            };
        }
        
        return { valid: true };
    }
    
    static validateData(data) {
        if (!data || data.length === 0) {
            return {
                valid: false,
                code: 'empty',
                error: 'Excel file is empty or has no valid data'
            };
        }
        
        const firstRow = data[0];
        const missingColumns = [];
        
        const hasColumn = (names) => names.some(name => firstRow.hasOwnProperty(name));
        
        if (!hasColumn(this.COLUMN_NAMES.id)) {
            missingColumns.push('Employee ID');
        }
        
        if (!hasColumn(this.COLUMN_NAMES.nameAr)) {
            missingColumns.push('Arabic Name');
        }
        
        if (!hasColumn(this.COLUMN_NAMES.nameEn)) {
            missingColumns.push('English Name');
        }
        
        if (missingColumns.length > 0) {
            return {
                valid: false,
                code: 'columns',
                columns: missingColumns,
                error: `Missing required columns: ${missingColumns.join(', ')}`
            };
        }
        
        return { valid: true };
    }
    
    static normalizeData(rawData) {
        const normalizedData = [];
        const seenIds = new Set();
        
        for (let row of rawData) {
            const id = this.extractValue(row, this.COLUMN_NAMES.id);
            const nameAr = this.extractValue(row, this.COLUMN_NAMES.nameAr);
            const nameEn = this.extractValue(row, this.COLUMN_NAMES.nameEn);
            
            if (!id || !nameAr || !nameEn) continue;
            
            const trimmedId = String(id).trim();
            const trimmedNameAr = String(nameAr).trim();
            const trimmedNameEn = String(nameEn).trim();
            
            if (seenIds.has(trimmedId)) continue;
            
            seenIds.add(trimmedId);
            
            normalizedData.push({
                id: trimmedId,
                nameAr: trimmedNameAr,
                nameEn: trimmedNameEn
            });
        }
        
        return normalizedData;
    }
    
    static extractValue(obj, keys) {
        for (let key of keys) {
            if (obj.hasOwnProperty(key) && obj[key] !== null && obj[key] !== undefined && obj[key] !== '') {
                return obj[key];
            }
        }
        return null;
    }
    
    static sanitizeInput(input) {
        if (typeof input !== 'string') return input;
        return input.replace(/[<>]/g, '');
    }
}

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
    
    static REQUIRED_COLUMNS = ['id', 'nameAr', 'nameEn'];
    
    static validateFile(file) {
        if (!file) {
            return { valid: false, error: 'No file selected' };
        }
        
        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        
        if (!this.VALID_EXTENSIONS.includes(fileExtension)) {
            return {
                valid: false,
                error: `Invalid file type. Please upload ${this.VALID_EXTENSIONS.join(', ')} files only.`
            };
        }
        
        if (file.size > 10 * 1024 * 1024) {
            return {
                valid: false,
                error: 'File size must be less than 10MB'
            };
        }
        
        return { valid: true };
    }
    
    static validateData(data) {
        if (!data || data.length === 0) {
            return {
                valid: false,
                error: 'Excel file is empty or has no valid data'
            };
        }
        
        const firstRow = data[0];
        const missingColumns = [];
        
        if (!firstRow.hasOwnProperty('id') && !firstRow.hasOwnProperty('ID') && 
            !firstRow.hasOwnProperty('Employee ID')) {
            missingColumns.push('Employee ID');
        }
        
        if (!firstRow.hasOwnProperty('nameAr') && !firstRow.hasOwnProperty('Arabic Name')) {
            missingColumns.push('Arabic Name');
        }
        
        if (!firstRow.hasOwnProperty('nameEn') && !firstRow.hasOwnProperty('English Name')) {
            missingColumns.push('English Name');
        }
        
        if (missingColumns.length > 0) {
            return {
                valid: false,
                error: `Missing required columns: ${missingColumns.join(', ')}`
            };
        }
        
        return { valid: true };
    }
    
    static normalizeData(rawData) {
        const normalizedData = [];
        const seenIds = new Set();
        
        for (let row of rawData) {
            const id = this.extractValue(row, ['id', 'ID', 'Employee ID']);
            const nameAr = this.extractValue(row, ['nameAr', 'Arabic Name', 'Name_AR']);
            const nameEn = this.extractValue(row, ['nameEn', 'English Name', 'Name_EN']);
            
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

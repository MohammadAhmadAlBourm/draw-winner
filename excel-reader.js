// ===================================
// EXCEL READER MODULE
// Handles reading and parsing Excel files
// ===================================

export class ExcelReader {
    
    static readFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    
                    const firstSheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[firstSheetName];
                    
                    const jsonData = XLSX.utils.sheet_to_json(worksheet, {
                        header: 1,
                        defval: '',
                        blankrows: false
                    });
                    
                    const parsedData = this.parseData(jsonData);
                    resolve(parsedData);
                    
                } catch (error) {
                    reject(new Error('Failed to parse Excel file: ' + error.message));
                }
            };
            
            reader.onerror = () => {
                reject(new Error('Failed to read file'));
            };
            
            reader.readAsArrayBuffer(file);
        });
    }
    
    static parseData(rawData) {
        if (!rawData || rawData.length < 2) {
            return [];
        }
        
        const headers = rawData[0].map(h => String(h).trim());
        const rows = rawData.slice(1);
        
        const result = [];
        
        for (let row of rows) {
            if (!row || row.length === 0 || row.every(cell => !cell)) {
                continue;
            }
            
            const obj = {};
            headers.forEach((header, index) => {
                if (header && row[index] !== undefined && row[index] !== null) {
                    obj[header] = row[index];
                }
            });
            
            if (Object.keys(obj).length > 0) {
                result.push(obj);
            }
        }
        
        return result;
    }
    
    static createExcelFromWinners(winnersData) {
        const ws_data = [
            ['Rank', 'Employee ID', 'English Name', 'Arabic Name']
        ];
        
        winnersData.winners.forEach(winner => {
            ws_data.push([
                winner.rank,
                winner.id,
                winner.nameEnglish,
                winner.nameArabic
            ]);
        });
        
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.aoa_to_sheet(ws_data);
        
        ws['!cols'] = [
            { wch: 8 },
            { wch: 15 },
            { wch: 30 },
            { wch: 30 }
        ];
        
        XLSX.utils.book_append_sheet(wb, ws, 'Winners');
        
        const timestamp = new Date().toISOString().slice(0, 10);
        const filename = `Winners_${timestamp}.xlsx`;
        
        XLSX.writeFile(wb, filename);
    }
}

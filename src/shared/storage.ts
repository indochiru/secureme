const STORAGE_KEY = 'secureme_data';

export const saveData = async (data: object): Promise<void> => {
    try {
        await chrome.storage.local.set({ [STORAGE_KEY]: data });
    } catch (error) {
        console.error('Error saving data to storage:', error);
    }
};

export const getData = async (): Promise<object | null> => {
    try {
        const result = await chrome.storage.local.get(STORAGE_KEY);
        return result[STORAGE_KEY] || null;
    } catch (error) {
        console.error('Error retrieving data from storage:', error);
        return null;
    }
};

export const clearData = async (): Promise<void> => {
    try {
        await chrome.storage.local.remove(STORAGE_KEY);
    } catch (error) {
        console.error('Error clearing data from storage:', error);
    }
};
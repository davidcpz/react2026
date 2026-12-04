const IMGBB_API_KEY = "4bbe30ed1dd766cff304c9fb9b147909";//reemplazar por apikey mia
const ENDPOINT = 'https://api.imgbb.com/1/upload';

export const uploadImage = async (File) => {
    const formData = new FormData();
    formData.append('image', File);
    
try {
    const response = await fetch(`${ENDPOINT}?key=${IMGBB_API_KEY}`, {
        method: 'POST',
        body: formData,
    });
    
    const data = await response.json();

    if (!data.success) {
        throw new Error('Error al subir la imagen');
    }

    return data.data.url;
} catch (error) {
    console.error('Error al subir la imagen:', error);
    throw error;
}
};

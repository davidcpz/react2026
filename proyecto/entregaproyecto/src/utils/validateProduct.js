export const validateProduct = (product) => {
    const errors = {};

if (!product.name.trim()) {
        errors.name = 'el nombre es obligatorio';
    }
if (!product.price || product.price <= 0) {
        errors.price = 'el precio es obligatorio y debe ser mayor a 0';
    }
if (!product.description.trim()) {
        errors.description = 'la descripcion es obligatoria';
    }

if (!product.category.trim()) {
        errors.category = 'la categoria es obligatoria';
    }

if (!product.file) {
        errors.file = 'Debes seleccionar una imagen';
    }
    return errors;
};



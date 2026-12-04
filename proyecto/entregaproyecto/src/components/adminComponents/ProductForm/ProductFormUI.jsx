export const ProductFormUI = ({product, errors, loading, onChange, onFileChange, onSubmit,}) => {
    return (
        <section>
            <form className= "product-form" onSubmit ={onSubmit}>
                <h2>Agregar nuevo producto</h2>

                <div>
                    <label> Nombre:</label>
                    <input 
                        type="text"
                        name="name"
                        value={product.name}
                        onChange={onChange}
                    />
                    {errors.name && <p className="error">{errors.name}</p>}
                </div>
            






            </form>
        </section>
    )
};

import React, { use } from 'react';
import { useState } from 'react';
import { useParams } from 'react-router';
import productService from '../service/product.service';
import { useEffect } from 'react';  

const EditProduct = () => {
    const [product, setProduct]=useState({
        productName:"",
        description:"",
        price:"",
        status:"",

    });
    const [msg,setMsg]=useState('');

const{id}= useParams();
console.log(id);


const handleChange=(e)=>{
    const value=e.target.value
    setProduct({...product,[e.target.name]:value});
}; 


const ProductUpdatee=(e)=>{
    e.preventDefault();
    console.log(product);
    productService.editProduct(product).then((res)=>{
       
        setMsg("Product updated Succesfully");
        


}).catch((error)=>{
    console.log(error);
});
    
};


    return(
        <>
        <div className='container'>
            <div className='row'>
                <div className='col-md-6 offset-md-3'>
                    <div className='card'>
                        <div className='cardHeader'>
                            <div className='card-header fs-3 text-center'>
                                Edit Product
                            </div>
                            {
                                msg &&
                                <p className='fs-4 text-center text-success'>{msg}</p>
                            }
                        </div>
                        <div className='card-body'>
                            <form onSubmit={(e)=>ProductUpdatee(e)}>
                                <div className='mb-3'>
                                    <label>Enter Product Name</label>
                                    <input type="text" name='productName' className='form-control' 
                                    onChange={(e)=>handleChange(e)}
                                    value={product.productName}
                                    />
                                
                                </div>
                                <div className='mb-3'>
                                    <label >Enter Description</label>
                                    <input type="text" name='description' className='form-control'
                                    onChange={(e)=>handleChange(e)} 
                                    value={product.description}/>
                                </div>
                                <div className='mb-3'>
                                    <label >Enter Price</label>
                                    <input type="text" name='price' className='form-control' 
                                    onChange={(e)=>handleChange(e)}
                                    value={product.price}/>
                                </div>
                                <div className='mb-3'>
                                    <label>Enter Status</label>
                                    <input type="text" name='status' className='form-control'
                                    onChange={(e)=>handleChange(e)}
                                    value={product.status} />
                                </div>
                                <button  className='btn btn-primary col-md-12'> Update</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        </>
    )
}
export default EditProduct
    
import React from "react"

let icon = false;

export const Digito = ({ digito }) => {
    
    return (
            <div className="flip rounded-3 bg-dark d-flex col-1 align-items-center">
                <div className="card-body digito text-light ">
                    {digito}
                </div>
            </div>
    );
}
import React from 'react';

const page = ({params}) => {
    return (
        <div>
            <h1>this is dynamic page {params.dyna}</h1>
        </div>
    );
};

export default page;
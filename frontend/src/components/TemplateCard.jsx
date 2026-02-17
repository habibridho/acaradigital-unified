import React from 'react';
import { Link } from 'react-router-dom';

const TemplateCard = ({ template }) => {
    return (
        <div className="template-card">
            <img src={template.preview_image} alt={template.name} />
            <h3>{template.name}</h3>
            <p>{template.description}</p>
            <Link to={`/editor/${template.id}`} className="btn">Use This Template</Link>
        </div>
    );
};

export default TemplateCard;

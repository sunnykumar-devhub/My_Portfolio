import React from 'react';

// Renders schema.org structured data. Escapes "<" so the JSON can never close the script tag early.
const JsonLd: React.FC<{ data: object }> = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
);

export default JsonLd;

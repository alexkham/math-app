


// // // import React, { useState, useEffect } from 'react';
// // // import { processContent } from '@/app/utils/contentProcessor';

// // // // Keep the existing CircleDisplay component
// // // const CircleDisplay = ({ size, isFullCircle = false, numerator, denominator }) => {
// // //   const radius = size * 0.45;
// // //   const center = size / 2;
// // //   const labelRadius = radius * 0.7;

// // //   const getFontSize = () => {
// // //     if (denominator <= 25) return 12;
// // //     if (denominator <= 50) return 10;
// // //     if (denominator <= 100) return 8;
// // //     return 6;
// // //   };

// // //   const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
// // //     const angleInRadians = (angleInDegrees - 90) * Math.PI / 180;
// // //     return {
// // //       x: centerX + (radius * Math.cos(angleInRadians)),
// // //       y: centerY + (radius * Math.sin(angleInRadians))
// // //     };
// // //   };

// // //   const getDivisionLines = () => {
// // //     if (isFullCircle) return null;
// // //     const lines = [];
// // //     const angleStep = 360 / denominator;
    
// // //     for (let i = 0; i < denominator; i++) {
// // //       const angle = i * angleStep;
// // //       const radians = (angle - 90) * Math.PI / 180;
// // //       const x2 = center + radius * Math.cos(radians);
// // //       const y2 = center + radius * Math.sin(radians);
      
// // //       lines.push(
// // //         <line
// // //           key={i}
// // //           x1={center}
// // //           y1={center}
// // //           x2={x2}
// // //           y2={y2}
// // //           stroke="black"
// // //           strokeWidth="0.5"
// // //           strokeOpacity="0.5"
// // //         />
// // //       );
// // //     }
// // //     return lines;
// // //   };

// // //   const getSegmentNumbers = () => {
// // //     if (isFullCircle) return null;
// // //     const numbers = [];
// // //     const angleStep = 360 / denominator;
// // //     const fontSize = getFontSize();
    
// // //     for (let i = 0; i < denominator; i++) {
// // //       const angle = i * angleStep + (angleStep / 2);
// // //       const radians = (angle - 90) * Math.PI / 180;
// // //       const x = center + labelRadius * Math.cos(radians);
// // //       const y = center + labelRadius * Math.sin(radians);
      
// // //       numbers.push(
// // //         <text
// // //           key={i}
// // //           x={x}
// // //           y={y}
// // //           textAnchor="middle"
// // //           dominantBaseline="middle"
// // //           style={{ fontSize: `${fontSize}px` }}
// // //         >
// // //           {i + 1}
// // //         </text>
// // //       );
// // //     }
// // //     return numbers;
// // //   };

// // //   const getFilledSegments = () => {
// // //     if (isFullCircle) return null;
// // //     const segments = [];
// // //     const angleStep = 360 / denominator;
    
// // //     for (let i = 0; i < numerator; i++) {
// // //       const startAngle = i * angleStep;
// // //       const endAngle = (i + 1) * angleStep;
      
// // //       const start = polarToCartesian(center, center, radius, endAngle);
// // //       const end = polarToCartesian(center, center, radius, startAngle);
// // //       const largeArcFlag = angleStep <= 180 ? 0 : 1;

// // //       const path = [
// // //         'M', center, center,
// // //         'L', start.x, start.y,
// // //         'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y,
// // //         'Z'
// // //       ].join(' ');
      
// // //       segments.push(
// // //         <path
// // //           key={i}
// // //           d={path}
// // //           fill="#3b82f6"
// // //           fillOpacity="0.3"
// // //         />
// // //       );
// // //     }
// // //     return segments;
// // //   };

// // //   return (
// // //     <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
// // //       {isFullCircle && (
// // //         <div style={{fontSize: '24px', fontWeight: 'bold', textAlign: 'center', marginBottom: '8px'}}>
// // //           {numerator} full circle{numerator > 1 ? 's' : ''}
// // //         </div>
// // //       )}
// // //       <svg width={size} height={size} aria-label={isFullCircle ? `${numerator} whole circles` : `${numerator}/${denominator} fraction circle`}>
// // //         <circle
// // //           cx={center}
// // //           cy={center}
// // //           r={radius}
// // //           fill={isFullCircle ? "#3b82f6" : "white"}
// // //           fillOpacity={isFullCircle ? 0.3 : 1}
// // //           stroke="black"
// // //           strokeWidth="1"
// // //         />
// // //         {getFilledSegments()}
// // //         {getDivisionLines()}
// // //         {getSegmentNumbers()}
// // //       </svg>
// // //     </div>
// // //   );
// // // };

// // // // Keep the existing DataTable component
// // // const DataTable = ({ originalNum, originalDenom, normalizedNum, normalizedDenom }) => {
// // //   const decimal = originalNum / originalDenom;
// // //   const percentage = (decimal * 100).toFixed(2);
  
// // //   const tableStyles = {
// // //     width: '100%',
// // //     maxWidth: '600px',
// // //     marginTop: '2rem',
// // //     borderCollapse: 'collapse',
// // //     border: '1px solid #e5e7eb',
// // //     borderRadius: '8px',
// // //     overflow: 'hidden'
// // //   };

// // //   const thStyles = {
// // //     padding: '12px 24px',
// // //     textAlign: 'left',
// // //     fontSize: '12px',
// // //     fontWeight: '500',
// // //     textTransform: 'uppercase',
// // //     backgroundColor: '#f9fafb',
// // //     color: '#6b7280',
// // //     borderBottom: '1px solid #e5e7eb'
// // //   };

// // //   const tdStyles = {
// // //     padding: '16px 24px',
// // //     fontSize: '14px',
// // //     color: '#111827',
// // //     borderBottom: '1px solid #e5e7eb'
// // //   };

// // //   return (
// // //     <table style={tableStyles}>
// // //       <thead>
// // //         <tr>
// // //           <th style={thStyles}>Input Fraction</th>
// // //           <th style={thStyles}>Normalized</th>
// // //           <th style={thStyles}>Decimal</th>
// // //           <th style={thStyles}>Percentage</th>
// // //         </tr>
// // //       </thead>
// // //       <tbody>
// // //         <tr>
// // //           <td style={tdStyles}>{originalNum}/{originalDenom}</td>
// // //           <td style={tdStyles}>{normalizedNum}/{normalizedDenom}</td>
// // //           <td style={tdStyles}>{decimal.toFixed(3)}</td>
// // //           <td style={tdStyles}>{percentage}%</td>
// // //         </tr>
// // //       </tbody>
// // //     </table>
// // //   );
// // // };

// // // // Keep the existing FractionCircle component
// // // const FractionCircle = ({ numerator, denominator }) => {
// // //   const calculateGCD = (a, b) => {
// // //     return b === 0 ? Math.abs(a) : calculateGCD(b, a % b);
// // //   };

// // //   const gcd = calculateGCD(numerator, denominator);
// // //   const normalizedNumerator = numerator / gcd;
// // //   const normalizedDenominator = denominator / gcd;

// // //   const getSize = () => {
// // //     if (normalizedDenominator <= 25) return 200;
// // //     if (normalizedDenominator <= 50) return 300;
// // //     if (normalizedDenominator <= 100) return 400;
// // //     return 500;
// // //   };

// // //   const wholeCircles = Math.floor(normalizedNumerator / normalizedDenominator);
// // //   const remainingNumerator = normalizedNumerator % normalizedDenominator;
// // //   const size = getSize();

// // //   return (
// // //     <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
// // //       <div style={{display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: '2rem', justifyContent: 'center'}}>
// // //         {wholeCircles > 0 && (
// // //           <div>
// // //             <CircleDisplay size={size} isFullCircle={true} numerator={wholeCircles} />
// // //           </div>
// // //         )}
// // //         {remainingNumerator > 0 && wholeCircles > 0 && (
// // //           <span style={{fontSize: '64px', fontWeight: 'bold', marginBottom: size/2 - 32}}>+</span>
// // //         )}
// // //         {remainingNumerator > 0 && (
// // //           <div>
// // //             <CircleDisplay 
// // //               size={size} 
// // //               numerator={remainingNumerator} 
// // //               denominator={normalizedDenominator} 
// // //             />
// // //           </div>
// // //         )}
// // //       </div>
// // //       <DataTable 
// // //         originalNum={numerator}
// // //         originalDenom={denominator}
// // //         normalizedNum={normalizedNumerator}
// // //         normalizedDenom={normalizedDenominator}
// // //       />
// // //     </div>
// // //   );
// // // };

// // // const FractionInputForm = ({ onSubmit, initialNumerator, initialDenominator }) => {
// // //   const [numerator, setNumerator] = useState(initialNumerator || 1);
// // //   const [denominator, setDenominator] = useState(initialDenominator || 4);
// // //   const [error, setError] = useState('');

// // //   // Auto-render on input change
// // //   useEffect(() => {
// // //     if (numerator && denominator) {
// // //       // Check for division by zero
// // //       if (Number(denominator) === 0) {
// // //         setError('Denominator cannot be zero');
// // //         return;
// // //       }
      
// // //       if (!Number.isInteger(Number(numerator)) || !Number.isInteger(Number(denominator))) {
// // //         setError('Both numerator and denominator must be integers');
// // //         return;
// // //       }
      
// // //       setError('');
// // //       onSubmit(Number(numerator), Number(denominator));
// // //     }
// // //   }, [numerator, denominator, onSubmit]);

// // //   const formStyles = {
// // //     width: '100%',
// // //     maxWidth: '400px',
// // //     marginBottom: '1rem',
// // //     padding: '1rem',
// // //     border: '1px solid #e5e7eb',
// // //     borderRadius: '8px',
// // //     backgroundColor: '#f9fafb'
// // //   };

// // //   const formContentStyles = {
// // //     display: 'flex',
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     gap: '1rem'
// // //   };

// // //   const inputGroupStyles = {
// // //     display: 'flex',
// // //     flexDirection: 'column',
// // //     gap: '0.5rem'
// // //   };

// // //   const labelStyles = {
// // //     fontSize: '14px',
// // //     fontWeight: '500'
// // //   };

// // //   const inputStyles = {
// // //     padding: '0.5rem',
// // //     border: '1px solid #d1d5db',
// // //     borderRadius: '4px',
// // //     width: '70px',
// // //     height: '20px'
// // //   };

// // //   const errorStyles = {
// // //     color: 'red',
// // //     fontSize: '14px',
// // //     marginBottom: '0.5rem'
// // //   };

// // //   const presetButtonStyles = {
// // //     padding: '0.25rem 0.5rem',
// // //     backgroundColor: '#3b82f6',
// // //     color: 'white',
// // //     border: '1px solid #2563eb',
// // //     borderRadius: '4px',
// // //     margin: '0.25rem',
// // //     cursor: 'pointer',
// // //     fontWeight: 'bold'
// // //   };

// // //   return (
// // //     <div style={formStyles}>
// // //       <h3 style={{margin: '0 0 0.5rem 0', fontSize: '16px'}}>Input Values Here</h3>
// // //       {error && <div style={errorStyles}>{error}</div>}
      
// // //       <div style={formContentStyles}>
// // //         <div style={inputGroupStyles}>
// // //           <label htmlFor="numerator" style={labelStyles}>Numerator</label>
// // //           <input
// // //             id="numerator"
// // //             type="number"
// // //             value={numerator}
// // //             onChange={(e) => setNumerator(e.target.value)}
// // //             style={inputStyles}
// // //             min="0"
// // //           />
// // //         </div>
        
// // //         <div style={inputGroupStyles}>
// // //           <label htmlFor="denominator" style={labelStyles}>Denominator</label>
// // //           <input
// // //             id="denominator"
// // //             type="number"
// // //             value={denominator}
// // //             onChange={(e) => setDenominator(e.target.value)}
// // //             style={inputStyles}
// // //             min="1"
// // //           />
// // //         </div>
// // //       </div>
      
// // //       <div style={{marginTop: '0.5rem'}}>
// // //         <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.25rem'}}>
// // //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(2); }}>1/2</button>
// // //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(3); }}>1/3</button>
// // //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(2); setDenominator(3); }}>2/3</button>
// // //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(4); }}>1/4</button>
// // //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(3); setDenominator(4); }}>3/4</button>
// // //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(5); }}>1/5</button>
// // //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(3); setDenominator(5); }}>3/5</button>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // // Add a new main App component to manage state
// // // const FractionCircleApp = () => {
// // //   const [fractionState, setFractionState] = useState({
// // //     numerator: 3,
// // //     denominator: 4,
// // //     showVisualization: true
// // //   });

// // //   const handleFractionSubmit = (numerator, denominator) => {
// // //     setFractionState({
// // //       numerator,
// // //       denominator,
// // //       showVisualization: true
// // //     });
// // //   };

// // //   return (
// // //     <div style={{padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
// // //       {/* <h1 style={{marginBottom: '2rem'}}>Fraction Circle Visualizer</h1> */}
// // //       <FractionInputForm 
// // //         onSubmit={handleFractionSubmit}
// // //         initialNumerator={fractionState.numerator}
// // //         initialDenominator={fractionState.denominator}
// // //       />
      
// // //       {fractionState.showVisualization && (
// // //         <FractionCircle 
// // //           numerator={fractionState.numerator} 
// // //           denominator={fractionState.denominator} 
// // //         />
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default FractionCircleApp;


// // import React, { useState, useEffect } from 'react';
// // import { processContent } from '@/app/utils/contentProcessor';

// // // Keep the existing CircleDisplay component
// // const CircleDisplay = ({ size, isFullCircle = false, numerator, denominator }) => {
// //   const radius = size * 0.45;
// //   const center = size / 2;
// //   const labelRadius = radius * 0.7;

// //   const getFontSize = () => {
// //     if (denominator <= 25) return 12;
// //     if (denominator <= 50) return 10;
// //     if (denominator <= 100) return 8;
// //     return 6;
// //   };

// //   const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
// //     const angleInRadians = (angleInDegrees - 90) * Math.PI / 180;
// //     return {
// //       x: centerX + (radius * Math.cos(angleInRadians)),
// //       y: centerY + (radius * Math.sin(angleInRadians))
// //     };
// //   };

// //   const getDivisionLines = () => {
// //     if (isFullCircle) return null;
// //     const lines = [];
// //     const angleStep = 360 / denominator;
    
// //     for (let i = 0; i < denominator; i++) {
// //       const angle = i * angleStep;
// //       const radians = (angle - 90) * Math.PI / 180;
// //       const x2 = center + radius * Math.cos(radians);
// //       const y2 = center + radius * Math.sin(radians);
      
// //       lines.push(
// //         <line
// //           key={i}
// //           x1={center}
// //           y1={center}
// //           x2={x2}
// //           y2={y2}
// //           stroke="black"
// //           strokeWidth="0.5"
// //           strokeOpacity="0.5"
// //         />
// //       );
// //     }
// //     return lines;
// //   };

// //   const getSegmentNumbers = () => {
// //     if (isFullCircle) return null;
// //     const numbers = [];
// //     const angleStep = 360 / denominator;
// //     const fontSize = getFontSize();
    
// //     for (let i = 0; i < denominator; i++) {
// //       const angle = i * angleStep + (angleStep / 2);
// //       const radians = (angle - 90) * Math.PI / 180;
// //       const x = center + labelRadius * Math.cos(radians);
// //       const y = center + labelRadius * Math.sin(radians);
      
// //       numbers.push(
// //         <text
// //           key={i}
// //           x={x}
// //           y={y}
// //           textAnchor="middle"
// //           dominantBaseline="middle"
// //           style={{ fontSize: `${fontSize}px` }}
// //         >
// //           {i + 1}
// //         </text>
// //       );
// //     }
// //     return numbers;
// //   };

// //   const getFilledSegments = () => {
// //     if (isFullCircle) return null;
// //     const segments = [];
// //     const angleStep = 360 / denominator;
    
// //     for (let i = 0; i < numerator; i++) {
// //       const startAngle = i * angleStep;
// //       const endAngle = (i + 1) * angleStep;
      
// //       const start = polarToCartesian(center, center, radius, endAngle);
// //       const end = polarToCartesian(center, center, radius, startAngle);
// //       const largeArcFlag = angleStep <= 180 ? 0 : 1;

// //       const path = [
// //         'M', center, center,
// //         'L', start.x, start.y,
// //         'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y,
// //         'Z'
// //       ].join(' ');
      
// //       segments.push(
// //         <path
// //           key={i}
// //           d={path}
// //           fill="#3b82f6"
// //           fillOpacity="0.3"
// //         />
// //       );
// //     }
// //     return segments;
// //   };

// //   return (
// //     <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
// //       {isFullCircle && (
// //         <div style={{fontSize: '24px', fontWeight: 'bold', textAlign: 'center', marginBottom: '8px'}}>
// //           {numerator} full circle{numerator > 1 ? 's' : ''}
// //         </div>
// //       )}
// //       <svg width={size} height={size} aria-label={isFullCircle ? `${numerator} whole circles` : `${numerator}/${denominator} fraction circle`}>
// //         <circle
// //           cx={center}
// //           cy={center}
// //           r={radius}
// //           fill={isFullCircle ? "#3b82f6" : "white"}
// //           fillOpacity={isFullCircle ? 0.3 : 1}
// //           stroke="black"
// //           strokeWidth="1"
// //         />
// //         {getFilledSegments()}
// //         {getDivisionLines()}
// //         {getSegmentNumbers()}
// //       </svg>
// //     </div>
// //   );
// // };

// // // Keep the existing DataTable component
// // const DataTable = ({ originalNum, originalDenom, normalizedNum, normalizedDenom }) => {
// //   const decimal = originalNum / originalDenom;
// //   const percentage = (decimal * 100).toFixed(2);
  
// //   const tableStyles = {
// //     width: '100%',
// //     maxWidth: '600px',
// //     marginTop: '2rem',
// //     borderCollapse: 'collapse',
// //     border: '1px solid #e5e7eb',
// //     borderRadius: '8px',
// //     overflow: 'hidden'
// //   };

// //   const thStyles = {
// //     padding: '12px 24px',
// //     textAlign: 'left',
// //     fontSize: '12px',
// //     fontWeight: '500',
// //     textTransform: 'uppercase',
// //     backgroundColor: '#f9fafb',
// //     color: '#6b7280',
// //     borderBottom: '1px solid #e5e7eb'
// //   };

// //   const tdStyles = {
// //     padding: '16px 24px',
// //     fontSize: '14px',
// //     color: '#111827',
// //     borderBottom: '1px solid #e5e7eb'
// //   };

// //   return (
// //     <table style={tableStyles}>
// //       <thead>
// //         <tr>
// //           <th style={thStyles}>Input Fraction</th>
// //           <th style={thStyles}>Normalized</th>
// //           <th style={thStyles}>Decimal</th>
// //           <th style={thStyles}>Percentage</th>
// //         </tr>
// //       </thead>
// //       <tbody>
// //         <tr>
// //           <td style={tdStyles}>{originalNum}/{originalDenom}</td>
// //           <td style={tdStyles}>{normalizedNum}/{normalizedDenom}</td>
// //           <td style={tdStyles}>{decimal.toFixed(3)}</td>
// //           <td style={tdStyles}>{percentage}%</td>
// //         </tr>
// //       </tbody>
// //     </table>
// //   );
// // };

// // // Keep the existing FractionCircle component
// // const FractionCircle = ({ numerator, denominator }) => {
// //   const calculateGCD = (a, b) => {
// //     return b === 0 ? Math.abs(a) : calculateGCD(b, a % b);
// //   };

// //   const gcd = calculateGCD(numerator, denominator);
// //   const normalizedNumerator = numerator / gcd;
// //   const normalizedDenominator = denominator / gcd;

// //   const getSize = () => {
// //     if (normalizedDenominator <= 25) return 200;
// //     if (normalizedDenominator <= 50) return 300;
// //     if (normalizedDenominator <= 100) return 400;
// //     return 500;
// //   };

// //   const wholeCircles = Math.floor(normalizedNumerator / normalizedDenominator);
// //   const remainingNumerator = normalizedNumerator % normalizedDenominator;
// //   const size = getSize();

// //   return (
// //     <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
// //       <div style={{display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: '2rem', justifyContent: 'center'}}>
// //         {wholeCircles > 0 && (
// //           <div>
// //             <CircleDisplay size={size} isFullCircle={true} numerator={wholeCircles} />
// //           </div>
// //         )}
// //         {remainingNumerator > 0 && wholeCircles > 0 && (
// //           <span style={{fontSize: '64px', fontWeight: 'bold', marginBottom: size/2 - 32}}>+</span>
// //         )}
// //         {remainingNumerator > 0 && (
// //           <div>
// //             <CircleDisplay 
// //               size={size} 
// //               numerator={remainingNumerator} 
// //               denominator={normalizedDenominator} 
// //             />
// //           </div>
// //         )}
// //       </div>
// //       <DataTable 
// //         originalNum={numerator}
// //         originalDenom={denominator}
// //         normalizedNum={normalizedNumerator}
// //         normalizedDenom={normalizedDenominator}
// //       />
// //     </div>
// //   );
// // };

// // const FractionInputForm = ({ onSubmit, initialNumerator, initialDenominator }) => {
// //   const [numerator, setNumerator] = useState(initialNumerator || 1);
// //   const [denominator, setDenominator] = useState(initialDenominator || 4);
// //   const [error, setError] = useState('');

// //   // Auto-render on input change
// //   useEffect(() => {
// //     if (numerator && denominator) {
// //       // Check for division by zero
// //       if (Number(denominator) === 0) {
// //         setError('Denominator cannot be zero');
// //         return;
// //       }
      
// //       if (!Number.isInteger(Number(numerator)) || !Number.isInteger(Number(denominator))) {
// //         setError('Both numerator and denominator must be integers');
// //         return;
// //       }
      
// //       setError('');
// //       onSubmit(Number(numerator), Number(denominator));
// //     }
// //   }, [numerator, denominator, onSubmit]);

// //   const formStyles = {
// //     width: '100%',
// //     maxWidth: '400px',
// //     marginBottom: '1rem',
// //     padding: '1rem',
// //     border: '1px solid #e5e7eb',
// //     borderRadius: '8px',
// //     backgroundColor: '#f9fafb'
// //   };

// //   const formContentStyles = {
// //     display: 'flex',
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     gap: '1rem'
// //   };

// //   const inputGroupStyles = {
// //     display: 'flex',
// //     flexDirection: 'column',
// //     gap: '0.5rem'
// //   };

// //   const labelStyles = {
// //     fontSize: '14px',
// //     fontWeight: '500'
// //   };

// //   const inputStyles = {
// //     padding: '0.5rem',
// //     border: '1px solid #d1d5db',
// //     borderRadius: '4px',
// //     width: '70px',
// //     height: '20px'
// //   };

// //   const errorStyles = {
// //     color: 'red',
// //     fontSize: '14px',
// //     marginBottom: '0.5rem'
// //   };

// //   const presetButtonStyles = {
// //     padding: '0.25rem 0.5rem',
// //     backgroundColor: '#3b82f6',
// //     color: 'white',
// //     border: '1px solid #2563eb',
// //     borderRadius: '4px',
// //     margin: '0.25rem',
// //     cursor: 'pointer',
// //     fontWeight: 'bold'
// //   };

// //   return (
// //     <div style={formStyles}>
// //       <h3 style={{margin: '0 0 0.5rem 0', fontSize: '16px'}}>Input Values Here</h3>
// //       {error && <div style={errorStyles}>{error}</div>}
      
// //       <div style={formContentStyles}>
// //         <div style={inputGroupStyles}>
// //           <label htmlFor="numerator" style={labelStyles}>Numerator</label>
// //           <input
// //             id="numerator"
// //             type="number"
// //             value={numerator}
// //             onChange={(e) => setNumerator(e.target.value)}
// //             style={inputStyles}
// //             min="0"
// //           />
// //         </div>
        
// //         <div style={inputGroupStyles}>
// //           <label htmlFor="denominator" style={labelStyles}>Denominator</label>
// //           <input
// //             id="denominator"
// //             type="number"
// //             value={denominator}
// //             onChange={(e) => setDenominator(e.target.value)}
// //             style={inputStyles}
// //             min="1"
// //           />
// //         </div>
// //       </div>
      
// //       <div style={{marginTop: '0.5rem'}}>
// //         <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.25rem'}}>
// //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(2); }}>1/2</button>
// //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(3); }}>1/3</button>
// //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(2); setDenominator(3); }}>2/3</button>
// //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(4); }}>1/4</button>
// //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(3); setDenominator(4); }}>3/4</button>
// //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(5); }}>1/5</button>
// //           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(3); setDenominator(5); }}>3/5</button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // // ExplanationPanel component
// // const ExplanationPanel = ({ numerator, denominator, customContent = null }) => {
// //   const decimal = (numerator / denominator).toFixed(4);
// //   const percentage = ((numerator / denominator) * 100).toFixed(2);
  
// //   const calculateGCD = (a, b) => {
// //     return b === 0 ? Math.abs(a) : calculateGCD(b, a % b);
// //   };

// //   const gcd = calculateGCD(numerator, denominator);
// //   const simplifiedNum = numerator / gcd;
// //   const simplifiedDenom = denominator / gcd;

// //   // Default content if none provided
// //   const getDefaultContent = () => {
// //     const isImproper = numerator > denominator;
// //     const wholeNumber = Math.floor(numerator / denominator);
// //     const remainder = numerator % denominator;
    
// //     return `
// // # Understanding Your Fraction

// // ## What You're Seeing

// // The circle visualization shows the **fraction ${numerator}/${denominator}**, which represents ${numerator} parts out of ${denominator} equal parts.

// // ${isImproper ? `Since this is an improper fraction (numerator > denominator), it equals ${wholeNumber} whole circle${wholeNumber > 1 ? 's' : ''}${remainder > 0 ? ` plus ${remainder}/${denominator}` : ''}.` : ''}

// // ## Fraction in Math

// // A **fraction** represents a part of a whole. In the fraction ${numerator}/${denominator}:
// // - **${numerator}** is the numerator (parts we have)
// // - **${denominator}** is the denominator (total equal parts)

// // ## Decimal and Percentage Forms

// // **Fraction to decimal**: ${numerator}/${denominator} = ${decimal}

// // **As a percentage**: ${percentage}%

// // ## Equivalent Fractions

// // ${numerator !== simplifiedNum || denominator !== simplifiedDenom 
// //   ? `Your fraction ${numerator}/${denominator} simplifies to **${simplifiedNum}/${simplifiedDenom}** by dividing both parts by ${gcd}.`
// //   : `Your fraction ${numerator}/${denominator} is already in its simplest form.`
// // }

// // Some equivalent fractions include:
// // - ${numerator}/${denominator}
// // - ${numerator * 2}/${denominator * 2}
// // - ${numerator * 3}/${denominator * 3}

// // ## Converting Fractions to Decimals

// // To convert any fraction to decimal:
// // 1. Divide the numerator by the denominator
// // 2. ${numerator} ÷ ${denominator} = ${decimal}

// // This visualization helps you understand how **fractions**, **decimals**, and **percentages** all represent the same mathematical concept in different forms.
// //     `;
// //   };

// //   const content = customContent || getDefaultContent();

// //   const panelStyles = {
// //     backgroundColor: '#f8f9fa',
// //     padding: '20px',
// //     borderRadius: '8px',
// //     height: 'fit-content',
// //     fontSize: '16px',
// //     lineHeight: '1.5',
// //     borderLeft: '4px solid #3b82f6'
// //   };

// //   return (
// //     <div style={panelStyles}>
// //       {processContent(content)}
// //     </div>
// //   );
// // };

// // // Updated main App component with side-by-side layout
// // const FractionCircleApp = ({ explanationContent = null }) => {
// //   const [fractionState, setFractionState] = useState({
// //     numerator: 3,
// //     denominator: 4,
// //     showVisualization: true
// //   });

// //   const handleFractionSubmit = (numerator, denominator) => {
// //     setFractionState({
// //       numerator,
// //       denominator,
// //       showVisualization: true
// //     });
// //   };

// //   const containerStyles = {
// //     padding: '20px',
// //     backgroundColor: '#fff',
// //     borderRadius: '12px',
// //     boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
// //     minHeight: '500px'
// //   };

// //   const mainContentStyles = {
// //     display: 'flex',
// //     gap: '30px',
// //     alignItems: 'start'
// //   };

// //   const visualizationSectionStyles = {
// //     flex: '1',
// //     display: 'flex',
// //     flexDirection: 'column',
// //     alignItems: 'center',
// //     paddingRight: '15px'
// //   };

// //   const explanationSectionStyles = {
// //     flex: '1',
// //     paddingLeft: '15px',
// //     borderLeft: '1px solid #e0e0e0'
// //   };

// //   return (
// //     <>
// //       <style>
// //         {`
// //           .explanation-content h1 {
// //             font-size: 24px !important;
// //             font-weight: bold !important;
// //             margin: 20px 0 15px 0 !important;
// //             color: #333 !important;
// //             line-height: 1.3 !important;
// //           }
// //           .explanation-content h2 {
// //             font-size: 20px !important;
// //             font-weight: bold !important;
// //             margin: 18px 0 12px 0 !important;
// //             color: #444 !important;
// //             line-height: 1.3 !important;
// //           }
// //           .explanation-content h3 {
// //             font-size: 18px !important;
// //             font-weight: bold !important;
// //             margin: 15px 0 10px 0 !important;
// //             color: #555 !important;
// //             line-height: 1.3 !important;
// //           }
// //           .explanation-content p {
// //             font-size: 16px !important;
// //             line-height: 1.5 !important;
// //             margin: 8px 0 !important;
// //             color: #666 !important;
// //           }
// //           .explanation-content ul, .explanation-content ol {
// //             margin: 8px 0 !important;
// //             padding-left: 20px !important;
// //           }
// //           .explanation-content li {
// //             font-size: 16px !important;
// //             line-height: 1.5 !important;
// //             margin: 4px 0 !important;
// //             color: #666 !important;
// //           }
// //           .explanation-content strong {
// //             font-weight: bold !important;
// //             color: #333 !important;
// //           }
// //         `}
// //       </style>
// //       <div style={containerStyles}>
// //         <div style={mainContentStyles}>
// //           <div style={visualizationSectionStyles}>
// //             <FractionInputForm 
// //               onSubmit={handleFractionSubmit}
// //               initialNumerator={fractionState.numerator}
// //               initialDenominator={fractionState.denominator}
// //             />
            
// //             {fractionState.showVisualization && (
// //               <FractionCircle 
// //                 numerator={fractionState.numerator} 
// //                 denominator={fractionState.denominator} 
// //               />
// //             )}
// //           </div>
          
// //           <div style={explanationSectionStyles}>
// //             <div className="explanation-content">
// //               <ExplanationPanel 
// //                 numerator={fractionState.numerator}
// //                 denominator={fractionState.denominator}
// //                 customContent={explanationContent}
// //               />
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // };

// // export default FractionCircleApp;


// import React, { useState, useEffect } from 'react';
// import { processContent } from '@/app/utils/contentProcessor';

// // Keep the existing CircleDisplay component
// const CircleDisplay = ({ size, isFullCircle = false, numerator, denominator }) => {
//   const radius = size * 0.45;
//   const center = size / 2;
//   const labelRadius = radius * 0.7;

//   const getFontSize = () => {
//     if (denominator <= 25) return 12;
//     if (denominator <= 50) return 10;
//     if (denominator <= 100) return 8;
//     return 6;
//   };

//   const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
//     const angleInRadians = (angleInDegrees - 90) * Math.PI / 180;
//     return {
//       x: centerX + (radius * Math.cos(angleInRadians)),
//       y: centerY + (radius * Math.sin(angleInRadians))
//     };
//   };

//   const getDivisionLines = () => {
//     if (isFullCircle) return null;
//     const lines = [];
//     const angleStep = 360 / denominator;
    
//     for (let i = 0; i < denominator; i++) {
//       const angle = i * angleStep;
//       const radians = (angle - 90) * Math.PI / 180;
//       const x2 = center + radius * Math.cos(radians);
//       const y2 = center + radius * Math.sin(radians);
      
//       lines.push(
//         <line
//           key={i}
//           x1={center}
//           y1={center}
//           x2={x2}
//           y2={y2}
//           stroke="black"
//           strokeWidth="0.5"
//           strokeOpacity="0.5"
//         />
//       );
//     }
//     return lines;
//   };

//   const getSegmentNumbers = () => {
//     if (isFullCircle) return null;
//     const numbers = [];
//     const angleStep = 360 / denominator;
//     const fontSize = getFontSize();
    
//     for (let i = 0; i < denominator; i++) {
//       const angle = i * angleStep + (angleStep / 2);
//       const radians = (angle - 90) * Math.PI / 180;
//       const x = center + labelRadius * Math.cos(radians);
//       const y = center + labelRadius * Math.sin(radians);
      
//       numbers.push(
//         <text
//           key={i}
//           x={x}
//           y={y}
//           textAnchor="middle"
//           dominantBaseline="middle"
//           style={{ fontSize: `${fontSize}px` }}
//         >
//           {i + 1}
//         </text>
//       );
//     }
//     return numbers;
//   };

//   const getFilledSegments = () => {
//     if (isFullCircle) return null;
//     const segments = [];
//     const angleStep = 360 / denominator;
    
//     for (let i = 0; i < numerator; i++) {
//       const startAngle = i * angleStep;
//       const endAngle = (i + 1) * angleStep;
      
//       const start = polarToCartesian(center, center, radius, endAngle);
//       const end = polarToCartesian(center, center, radius, startAngle);
//       const largeArcFlag = angleStep <= 180 ? 0 : 1;

//       const path = [
//         'M', center, center,
//         'L', start.x, start.y,
//         'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y,
//         'Z'
//       ].join(' ');
      
//       segments.push(
//         <path
//           key={i}
//           d={path}
//           fill="#3b82f6"
//           fillOpacity="0.3"
//         />
//       );
//     }
//     return segments;
//   };

//   return (
//     <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
//       {isFullCircle && (
//         <div style={{fontSize: '24px', fontWeight: 'bold', textAlign: 'center', marginBottom: '8px'}}>
//           {numerator} full circle{numerator > 1 ? 's' : ''}
//         </div>
//       )}
//       <svg width={size} height={size} aria-label={isFullCircle ? `${numerator} whole circles` : `${numerator}/${denominator} fraction circle`}>
//         <circle
//           cx={center}
//           cy={center}
//           r={radius}
//           fill={isFullCircle ? "#3b82f6" : "white"}
//           fillOpacity={isFullCircle ? 0.3 : 1}
//           stroke="black"
//           strokeWidth="1"
//         />
//         {getFilledSegments()}
//         {getDivisionLines()}
//         {getSegmentNumbers()}
//       </svg>
//     </div>
//   );
// };

// // Keep the existing DataTable component
// const DataTable = ({ originalNum, originalDenom, normalizedNum, normalizedDenom }) => {
//   const decimal = originalNum / originalDenom;
//   const percentage = (decimal * 100).toFixed(2);
  
//   const tableStyles = {
//     width: '100%',
//     maxWidth: '600px',
//     marginTop: '2rem',
//     borderCollapse: 'collapse',
//     border: '1px solid #e5e7eb',
//     borderRadius: '8px',
//     overflow: 'hidden'
//   };

//   const thStyles = {
//     padding: '12px 24px',
//     textAlign: 'left',
//     fontSize: '12px',
//     fontWeight: '500',
//     textTransform: 'uppercase',
//     backgroundColor: '#f9fafb',
//     color: '#6b7280',
//     borderBottom: '1px solid #e5e7eb'
//   };

//   const tdStyles = {
//     padding: '16px 24px',
//     fontSize: '14px',
//     color: '#111827',
//     borderBottom: '1px solid #e5e7eb'
//   };

//   return (
//     <table style={tableStyles}>
//       <thead>
//         <tr>
//           <th style={thStyles}>Input Fraction</th>
//           <th style={thStyles}>Normalized</th>
//           <th style={thStyles}>Decimal</th>
//           <th style={thStyles}>Percentage</th>
//         </tr>
//       </thead>
//       <tbody>
//         <tr>
//           <td style={tdStyles}>{originalNum}/{originalDenom}</td>
//           <td style={tdStyles}>{normalizedNum}/{normalizedDenom}</td>
//           <td style={tdStyles}>{decimal.toFixed(3)}</td>
//           <td style={tdStyles}>{percentage}%</td>
//         </tr>
//       </tbody>
//     </table>
//   );
// };

// // Keep the existing FractionCircle component
// const FractionCircle = ({ numerator, denominator }) => {
//   const calculateGCD = (a, b) => {
//     return b === 0 ? Math.abs(a) : calculateGCD(b, a % b);
//   };

//   const gcd = calculateGCD(numerator, denominator);
//   const normalizedNumerator = numerator / gcd;
//   const normalizedDenominator = denominator / gcd;

//   const getSize = () => {
//     if (normalizedDenominator <= 25) return 200;
//     if (normalizedDenominator <= 50) return 300;
//     if (normalizedDenominator <= 100) return 400;
//     return 500;
//   };

//   const wholeCircles = Math.floor(normalizedNumerator / normalizedDenominator);
//   const remainingNumerator = normalizedNumerator % normalizedDenominator;
//   const size = getSize();

//   return (
//     <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
//       <div style={{display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: '2rem', justifyContent: 'center'}}>
//         {wholeCircles > 0 && (
//           <div>
//             <CircleDisplay size={size} isFullCircle={true} numerator={wholeCircles} />
//           </div>
//         )}
//         {remainingNumerator > 0 && wholeCircles > 0 && (
//           <span style={{fontSize: '64px', fontWeight: 'bold', marginBottom: size/2 - 32}}>+</span>
//         )}
//         {remainingNumerator > 0 && (
//           <div>
//             <CircleDisplay 
//               size={size} 
//               numerator={remainingNumerator} 
//               denominator={normalizedDenominator} 
//             />
//           </div>
//         )}
//       </div>
//       <DataTable 
//         originalNum={numerator}
//         originalDenom={denominator}
//         normalizedNum={normalizedNumerator}
//         normalizedDenom={normalizedDenominator}
//       />
//     </div>
//   );
// };

// const FractionInputForm = ({ onSubmit, initialNumerator, initialDenominator }) => {
//   const [numerator, setNumerator] = useState(initialNumerator || 1);
//   const [denominator, setDenominator] = useState(initialDenominator || 4);
//   const [error, setError] = useState('');

//   // Auto-render on input change
//   useEffect(() => {
//     if (numerator && denominator) {
//       // Check for division by zero
//       if (Number(denominator) === 0) {
//         setError('Denominator cannot be zero');
//         return;
//       }
      
//       if (!Number.isInteger(Number(numerator)) || !Number.isInteger(Number(denominator))) {
//         setError('Both numerator and denominator must be integers');
//         return;
//       }
      
//       setError('');
//       onSubmit(Number(numerator), Number(denominator));
//     }
//   }, [numerator, denominator, onSubmit]);

//   const formStyles = {
//     width: '100%',
//     maxWidth: '400px',
//     marginBottom: '1rem',
//     padding: '1rem',
//     border: '1px solid #e5e7eb',
//     borderRadius: '8px',
//     backgroundColor: '#f9fafb'
//   };

//   const formContentStyles = {
//     display: 'flex',
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: '1rem'
//   };

//   const inputGroupStyles = {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '0.5rem'
//   };

//   const labelStyles = {
//     fontSize: '14px',
//     fontWeight: '500'
//   };

//   const inputStyles = {
//     padding: '0.5rem',
//     border: '1px solid #d1d5db',
//     borderRadius: '4px',
//     width: '70px',
//     height: '20px'
//   };

//   const errorStyles = {
//     color: 'red',
//     fontSize: '14px',
//     marginBottom: '0.5rem'
//   };

//   const presetButtonStyles = {
//     padding: '0.25rem 0.5rem',
//     backgroundColor: '#3b82f6',
//     color: 'white',
//     border: '1px solid #2563eb',
//     borderRadius: '4px',
//     margin: '0.25rem',
//     cursor: 'pointer',
//     fontWeight: 'bold'
//   };

//   return (
//     <div style={formStyles}>
//       <h3 style={{margin: '0 0 0.5rem 0', fontSize: '16px'}}>Input Values Here</h3>
//       {error && <div style={errorStyles}>{error}</div>}
      
//       <div style={formContentStyles}>
//         <div style={inputGroupStyles}>
//           <label htmlFor="numerator" style={labelStyles}>Numerator</label>
//           <input
//             id="numerator"
//             type="number"
//             value={numerator}
//             onChange={(e) => setNumerator(e.target.value)}
//             style={inputStyles}
//             min="0"
//           />
//         </div>
        
//         <div style={inputGroupStyles}>
//           <label htmlFor="denominator" style={labelStyles}>Denominator</label>
//           <input
//             id="denominator"
//             type="number"
//             value={denominator}
//             onChange={(e) => setDenominator(e.target.value)}
//             style={inputStyles}
//             min="1"
//           />
//         </div>
//       </div>
      
//       <div style={{marginTop: '0.5rem'}}>
//         <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.25rem'}}>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(2); }}>1/2</button>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(3); }}>1/3</button>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(2); setDenominator(3); }}>2/3</button>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(4); }}>1/4</button>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(3); setDenominator(4); }}>3/4</button>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(5); }}>1/5</button>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(3); setDenominator(5); }}>3/5</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ExplanationPanel component
// const ExplanationPanel = ({ numerator, denominator, customContent = null }) => {
//   const decimal = (numerator / denominator).toFixed(4);
//   const percentage = ((numerator / denominator) * 100).toFixed(2);
  
//   const calculateGCD = (a, b) => {
//     return b === 0 ? Math.abs(a) : calculateGCD(b, a % b);
//   };

//   const gcd = calculateGCD(numerator, denominator);
//   const simplifiedNum = numerator / gcd;
//   const simplifiedDenom = denominator / gcd;

//   // Default content if none provided
//   const getDefaultContent = () => {
//     const isImproper = numerator > denominator;
//     const wholeNumber = Math.floor(numerator / denominator);
//     const remainder = numerator % denominator;
    
//     return `
// # Understanding Your Fraction

// ## What You're Seeing

// The circle visualization shows the **fraction ${numerator}/${denominator}**, which represents ${numerator} parts out of ${denominator} equal parts.

// ${isImproper ? `Since this is an improper fraction (numerator > denominator), it equals ${wholeNumber} whole circle${wholeNumber > 1 ? 's' : ''}${remainder > 0 ? ` plus ${remainder}/${denominator}` : ''}.` : ''}

// ## Fraction in Math

// A **fraction** represents a part of a whole. In the fraction ${numerator}/${denominator}:
// - **${numerator}** is the numerator (parts we have)
// - **${denominator}** is the denominator (total equal parts)

// ## Decimal and Percentage Forms

// **Fraction to decimal**: ${numerator}/${denominator} = ${decimal}

// **As a percentage**: ${percentage}%

// ## Equivalent Fractions

// ${numerator !== simplifiedNum || denominator !== simplifiedDenom 
//   ? `Your fraction ${numerator}/${denominator} simplifies to **${simplifiedNum}/${simplifiedDenom}** by dividing both parts by ${gcd}.`
//   : `Your fraction ${numerator}/${denominator} is already in its simplest form.`
// }

// Some equivalent fractions include:
// - ${numerator}/${denominator}
// - ${numerator * 2}/${denominator * 2}
// - ${numerator * 3}/${denominator * 3}

// ## Converting Fractions to Decimals

// To convert any fraction to decimal:
// 1. Divide the numerator by the denominator
// 2. ${numerator} ÷ ${denominator} = ${decimal}

// This visualization helps you understand how **fractions**, **decimals**, and **percentages** all represent the same mathematical concept in different forms.
//     `;
//   };

//   const content = customContent || getDefaultContent();

//   const panelStyles = {
//     backgroundColor: '#f8f9fa',
//     padding: '20px',
//     borderRadius: '8px',
//     height: 'fit-content',
//     fontSize: '16px',
//     lineHeight: '1.5',
//     borderLeft: '4px solid #3b82f6'
//   };

//   return (
//     <div style={panelStyles}>
//       {processContent(content)}
//     </div>
//   );
// };

// // Updated main App component with side-by-side layout
// const FractionCircleApp = ({ explanationContent = null }) => {
//   const [fractionState, setFractionState] = useState({
//     numerator: 3,
//     denominator: 4,
//     showVisualization: true
//   });

//   const handleFractionSubmit = (numerator, denominator) => {
//     setFractionState({
//       numerator,
//       denominator,
//       showVisualization: true
//     });
//   };

//   const containerStyles = {
//     padding: '20px',
//     backgroundColor: '#fff',
//     borderRadius: '12px',
//     boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
//     minHeight: '500px'
//   };

//   const mainContentStyles = {
//     display: 'flex',
//     gap: '30px',
//     alignItems: 'start'
//   };

//   const visualizationSectionStyles = {
//     flex: '1',
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'center',
//     paddingRight: '15px'
//   };

//   const explanationSectionStyles = {
//     flex: '1',
//     paddingLeft: '15px',
//     borderLeft: '1px solid #e0e0e0'
//   };

//   return (
//     <>
//       <style>
//         {`
//           .explanation-content h1 {
//             font-size: 22px !important;
//             font-weight: bold !important;
//             margin: 6px 0 4px 0 !important;
//             color: #333 !important;
//             line-height: 1.1 !important;
//           }
//           .explanation-content h2 {
//             font-size: 18px !important;
//             font-weight: bold !important;
//             margin: 5px 0 3px 0 !important;
//             color: #444 !important;
//             line-height: 1.1 !important;
//           }
//           .explanation-content h3 {
//             font-size: 16px !important;
//             font-weight: bold !important;
//             margin: 4px 0 2px 0 !important;
//             color: #555 !important;
//             line-height: 1.1 !important;
//           }
//           .explanation-content p {
//             font-size: 15px !important;
//             line-height: 1.2 !important;
//             margin: 2px 0 3px 0 !important;
//             color: #666 !important;
//           }
//           .explanation-content ul, .explanation-content ol {
//             margin: 2px 0 3px 0 !important;
//             padding-left: 18px !important;
//           }
//           .explanation-content li {
//             font-size: 15px !important;
//             line-height: 1.2 !important;
//             margin: 1px 0 !important;
//             color: #666 !important;
//           }
//           .explanation-content strong {
//             font-weight: bold !important;
//             color: #333 !important;
//           }
//         `}
//       </style>
//       <div style={containerStyles}>
//         <div style={mainContentStyles}>
//           <div style={visualizationSectionStyles}>
//             <FractionInputForm 
//               onSubmit={handleFractionSubmit}
//               initialNumerator={fractionState.numerator}
//               initialDenominator={fractionState.denominator}
//             />
            
//             {fractionState.showVisualization && (
//               <FractionCircle 
//                 numerator={fractionState.numerator} 
//                 denominator={fractionState.denominator} 
//               />
//             )}
//           </div>
          
//           <div style={explanationSectionStyles}>
//             <div className="explanation-content">
//               <ExplanationPanel 
//                 numerator={fractionState.numerator}
//                 denominator={fractionState.denominator}
//                 customContent={explanationContent}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default FractionCircleApp;


// import React, { useState, useEffect } from 'react';
// import { processContent } from '@/app/utils/contentProcessor';

// // Keep the existing CircleDisplay component
// const CircleDisplay = ({ size, isFullCircle = false, numerator, denominator }) => {
//   const radius = size * 0.45;
//   const center = size / 2;
//   const labelRadius = radius * 0.7;

//   const getFontSize = () => {
//     if (denominator <= 25) return 12;
//     if (denominator <= 50) return 10;
//     if (denominator <= 100) return 8;
//     return 6;
//   };

//   const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
//     const angleInRadians = (angleInDegrees - 90) * Math.PI / 180;
//     return {
//       x: centerX + (radius * Math.cos(angleInRadians)),
//       y: centerY + (radius * Math.sin(angleInRadians))
//     };
//   };

//   const getDivisionLines = () => {
//     if (isFullCircle) return null;
//     const lines = [];
//     const angleStep = 360 / denominator;
    
//     for (let i = 0; i < denominator; i++) {
//       const angle = i * angleStep;
//       const radians = (angle - 90) * Math.PI / 180;
//       const x2 = center + radius * Math.cos(radians);
//       const y2 = center + radius * Math.sin(radians);
      
//       lines.push(
//         <line
//           key={i}
//           x1={center}
//           y1={center}
//           x2={x2}
//           y2={y2}
//           stroke="black"
//           strokeWidth="0.5"
//           strokeOpacity="0.5"
//         />
//       );
//     }
//     return lines;
//   };

//   const getSegmentNumbers = () => {
//     if (isFullCircle) return null;
//     const numbers = [];
//     const angleStep = 360 / denominator;
//     const fontSize = getFontSize();
    
//     for (let i = 0; i < denominator; i++) {
//       const angle = i * angleStep + (angleStep / 2);
//       const radians = (angle - 90) * Math.PI / 180;
//       const x = center + labelRadius * Math.cos(radians);
//       const y = center + labelRadius * Math.sin(radians);
      
//       numbers.push(
//         <text
//           key={i}
//           x={x}
//           y={y}
//           textAnchor="middle"
//           dominantBaseline="middle"
//           style={{ fontSize: `${fontSize}px` }}
//         >
//           {i + 1}
//         </text>
//       );
//     }
//     return numbers;
//   };

//   const getFilledSegments = () => {
//     if (isFullCircle) return null;
//     const segments = [];
//     const angleStep = 360 / denominator;
    
//     for (let i = 0; i < numerator; i++) {
//       const startAngle = i * angleStep;
//       const endAngle = (i + 1) * angleStep;
      
//       const start = polarToCartesian(center, center, radius, endAngle);
//       const end = polarToCartesian(center, center, radius, startAngle);
//       const largeArcFlag = angleStep <= 180 ? 0 : 1;

//       const path = [
//         'M', center, center,
//         'L', start.x, start.y,
//         'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y,
//         'Z'
//       ].join(' ');
      
//       segments.push(
//         <path
//           key={i}
//           d={path}
//           fill="#3b82f6"
//           fillOpacity="0.3"
//         />
//       );
//     }
//     return segments;
//   };

//   return (
//     <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
//       {isFullCircle && (
//         <div style={{fontSize: '24px', fontWeight: 'bold', textAlign: 'center', marginBottom: '8px'}}>
//           {numerator} full circle{numerator > 1 ? 's' : ''}
//         </div>
//       )}
//       <svg width={size} height={size} aria-label={isFullCircle ? `${numerator} whole circles` : `${numerator}/${denominator} fraction circle`}>
//         <circle
//           cx={center}
//           cy={center}
//           r={radius}
//           fill={isFullCircle ? "#3b82f6" : "white"}
//           fillOpacity={isFullCircle ? 0.3 : 1}
//           stroke="black"
//           strokeWidth="1"
//         />
//         {getFilledSegments()}
//         {getDivisionLines()}
//         {getSegmentNumbers()}
//       </svg>
//     </div>
//   );
// };

// // Keep the existing DataTable component
// const DataTable = ({ originalNum, originalDenom, normalizedNum, normalizedDenom }) => {
//   const decimal = originalNum / originalDenom;
//   const percentage = (decimal * 100).toFixed(2);
  
//   const tableStyles = {
//     width: '100%',
//     maxWidth: '600px',
//     marginTop: '2rem',
//     borderCollapse: 'collapse',
//     border: '1px solid #e5e7eb',
//     borderRadius: '8px',
//     overflow: 'hidden'
//   };

//   const thStyles = {
//     padding: '12px 24px',
//     textAlign: 'left',
//     fontSize: '12px',
//     fontWeight: '500',
//     textTransform: 'uppercase',
//     backgroundColor: '#f9fafb',
//     color: '#6b7280',
//     borderBottom: '1px solid #e5e7eb'
//   };

//   const tdStyles = {
//     padding: '16px 24px',
//     fontSize: '14px',
//     color: '#111827',
//     borderBottom: '1px solid #e5e7eb'
//   };

//   return (
//     <table style={tableStyles}>
//       <thead>
//         <tr>
//           <th style={thStyles}>Input Fraction</th>
//           <th style={thStyles}>Normalized</th>
//           <th style={thStyles}>Decimal</th>
//           <th style={thStyles}>Percentage</th>
//         </tr>
//       </thead>
//       <tbody>
//         <tr>
//           <td style={tdStyles}>{originalNum}/{originalDenom}</td>
//           <td style={tdStyles}>{normalizedNum}/{normalizedDenom}</td>
//           <td style={tdStyles}>{decimal.toFixed(3)}</td>
//           <td style={tdStyles}>{percentage}%</td>
//         </tr>
//       </tbody>
//     </table>
//   );
// };

// // Keep the existing FractionCircle component
// const FractionCircle = ({ numerator, denominator }) => {
//   const calculateGCD = (a, b) => {
//     return b === 0 ? Math.abs(a) : calculateGCD(b, a % b);
//   };

//   const gcd = calculateGCD(numerator, denominator);
//   const normalizedNumerator = numerator / gcd;
//   const normalizedDenominator = denominator / gcd;

//   const getSize = () => {
//     if (normalizedDenominator <= 25) return 200;
//     if (normalizedDenominator <= 50) return 300;
//     if (normalizedDenominator <= 100) return 400;
//     return 500;
//   };

//   const wholeCircles = Math.floor(normalizedNumerator / normalizedDenominator);
//   const remainingNumerator = normalizedNumerator % normalizedDenominator;
//   const size = getSize();

//   return (
//     <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
//       <div style={{display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: '2rem', justifyContent: 'center'}}>
//         {wholeCircles > 0 && (
//           <div>
//             <CircleDisplay size={size} isFullCircle={true} numerator={wholeCircles} />
//           </div>
//         )}
//         {remainingNumerator > 0 && wholeCircles > 0 && (
//           <span style={{fontSize: '64px', fontWeight: 'bold', marginBottom: size/2 - 32}}>+</span>
//         )}
//         {remainingNumerator > 0 && (
//           <div>
//             <CircleDisplay 
//               size={size} 
//               numerator={remainingNumerator} 
//               denominator={normalizedDenominator} 
//             />
//           </div>
//         )}
//       </div>
//       <DataTable 
//         originalNum={numerator}
//         originalDenom={denominator}
//         normalizedNum={normalizedNumerator}
//         normalizedDenom={normalizedDenominator}
//       />
//     </div>
//   );
// };

// const FractionInputForm = ({ onSubmit, initialNumerator, initialDenominator }) => {
//   const [numerator, setNumerator] = useState(initialNumerator || 1);
//   const [denominator, setDenominator] = useState(initialDenominator || 4);
//   const [error, setError] = useState('');

//   // Auto-render on input change
//   useEffect(() => {
//     if (numerator && denominator) {
//       // Check for division by zero
//       if (Number(denominator) === 0) {
//         setError('Denominator cannot be zero');
//         return;
//       }
      
//       if (!Number.isInteger(Number(numerator)) || !Number.isInteger(Number(denominator))) {
//         setError('Both numerator and denominator must be integers');
//         return;
//       }
      
//       setError('');
//       onSubmit(Number(numerator), Number(denominator));
//     }
//   }, [numerator, denominator, onSubmit]);

//   const formStyles = {
//     width: '100%',
//     maxWidth: '400px',
//     marginBottom: '1rem',
//     padding: '1rem',
//     border: '1px solid #e5e7eb',
//     borderRadius: '8px',
//     backgroundColor: '#f9fafb'
//   };

//   const formContentStyles = {
//     display: 'flex',
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: '1rem'
//   };

//   const inputGroupStyles = {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '0.5rem'
//   };

//   const labelStyles = {
//     fontSize: '14px',
//     fontWeight: '500'
//   };

//   const inputStyles = {
//     padding: '0.5rem',
//     border: '1px solid #d1d5db',
//     borderRadius: '4px',
//     width: '70px',
//     height: '20px'
//   };

//   const errorStyles = {
//     color: 'red',
//     fontSize: '14px',
//     marginBottom: '0.5rem'
//   };

//   const presetButtonStyles = {
//     padding: '0.25rem 0.5rem',
//     backgroundColor: '#3b82f6',
//     color: 'white',
//     border: '1px solid #2563eb',
//     borderRadius: '4px',
//     margin: '0.25rem',
//     cursor: 'pointer',
//     fontWeight: 'bold'
//   };

//   return (
//     <div style={formStyles}>
//       <h3 style={{margin: '0 0 0.5rem 0', fontSize: '16px'}}>Input Values Here</h3>
//       {error && <div style={errorStyles}>{error}</div>}
      
//       <div style={formContentStyles}>
//         <div style={inputGroupStyles}>
//           <label htmlFor="numerator" style={labelStyles}>Numerator</label>
//           <input
//             id="numerator"
//             type="number"
//             value={numerator}
//             onChange={(e) => setNumerator(e.target.value)}
//             style={inputStyles}
//             min="0"
//           />
//         </div>
        
//         <div style={inputGroupStyles}>
//           <label htmlFor="denominator" style={labelStyles}>Denominator</label>
//           <input
//             id="denominator"
//             type="number"
//             value={denominator}
//             onChange={(e) => setDenominator(e.target.value)}
//             style={inputStyles}
//             min="1"
//           />
//         </div>
//       </div>
      
//       <div style={{marginTop: '0.5rem'}}>
//         <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.25rem'}}>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(2); }}>1/2</button>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(3); }}>1/3</button>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(2); setDenominator(3); }}>2/3</button>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(4); }}>1/4</button>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(3); setDenominator(4); }}>3/4</button>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(5); }}>1/5</button>
//           <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(3); setDenominator(5); }}>3/5</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ExplanationPanel component
// const ExplanationPanel = ({ numerator, denominator, customContent = null }) => {
//   const decimal = (numerator / denominator).toFixed(4);
//   const percentage = ((numerator / denominator) * 100).toFixed(2);
  
//   const calculateGCD = (a, b) => {
//     return b === 0 ? Math.abs(a) : calculateGCD(b, a % b);
//   };

//   const gcd = calculateGCD(numerator, denominator);
//   const simplifiedNum = numerator / gcd;
//   const simplifiedDenom = denominator / gcd;

//   // Default content if none provided
//   const getDefaultContent = () => {
//     const isImproper = numerator > denominator;
//     const wholeNumber = Math.floor(numerator / denominator);
//     const remainder = numerator % denominator;
    
//     return `
// # Understanding Your Fraction

// ## What You're Seeing

// The circle visualization shows the **fraction ${numerator}/${denominator}**, which represents ${numerator} parts out of ${denominator} equal parts.

// ${isImproper ? `Since this is an improper fraction (numerator > denominator), it equals ${wholeNumber} whole circle${wholeNumber > 1 ? 's' : ''}${remainder > 0 ? ` plus ${remainder}/${denominator}` : ''}.` : ''}

// ## Fraction in Math

// A **fraction** represents a part of a whole. In the fraction ${numerator}/${denominator}:
// - **${numerator}** is the numerator (parts we have)
// - **${denominator}** is the denominator (total equal parts)

// ## Decimal and Percentage Forms

// **Fraction to decimal**: ${numerator}/${denominator} = ${decimal}

// **As a percentage**: ${percentage}%

// ## Equivalent Fractions

// ${numerator !== simplifiedNum || denominator !== simplifiedDenom 
//   ? `Your fraction ${numerator}/${denominator} simplifies to **${simplifiedNum}/${simplifiedDenom}** by dividing both parts by ${gcd}.`
//   : `Your fraction ${numerator}/${denominator} is already in its simplest form.`
// }

// Some equivalent fractions include:
// - ${numerator}/${denominator}
// - ${numerator * 2}/${denominator * 2}
// - ${numerator * 3}/${denominator * 3}

// ## Converting Fractions to Decimals

// To convert any fraction to decimal:
// 1. Divide the numerator by the denominator
// 2. ${numerator} ÷ ${denominator} = ${decimal}

// This visualization helps you understand how **fractions**, **decimals**, and **percentages** all represent the same mathematical concept in different forms.
//     `;
//   };

//   const content = customContent || getDefaultContent();

//   const panelStyles = {
//     backgroundColor: '#f8f9fa',
//     padding: '20px',
//     borderRadius: '8px',
//     height: 'fit-content',
//     fontSize: '16px',
//     lineHeight: '1.5',
//     borderLeft: '4px solid #3b82f6'
//   };

//   return (
//     <div style={panelStyles}>
//       {processContent(content)}
//     </div>
//   );
// };

// // Updated main App component with side-by-side layout
// const FractionCircleApp = ({ explanationContent = null }) => {
//   const [fractionState, setFractionState] = useState({
//     numerator: 3,
//     denominator: 4,
//     showVisualization: true
//   });

//   const handleFractionSubmit = (numerator, denominator) => {
//     setFractionState({
//       numerator,
//       denominator,
//       showVisualization: true
//     });
//   };

//   const containerStyles = {
//     padding: '20px',
//     backgroundColor: '#fff',
//     borderRadius: '12px',
//     boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
//     minHeight: '500px'
//   };

//   const mainContentStyles = {
//     display: 'flex',
//     gap: '30px',
//     alignItems: 'start'
//   };

//   const visualizationSectionStyles = {
//     flex: '1',
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'center',
//     paddingRight: '15px'
//   };

//   const explanationSectionStyles = {
//     flex: '1',
//     paddingLeft: '15px',
//     borderLeft: '1px solid #e0e0e0'
//   };

//   return (
//     <>
//       <style>
//         {`
//           .explanation-content * {
//             margin: 0 !important;
//             padding: 0 !important;
//           }
//           .explanation-content h1 {
//             font-size: 22px !important;
//             font-weight: bold !important;
//             margin: 8px 0 4px 0 !important;
//             color: #333 !important;
//             line-height: 1.1 !important;
//           }
//           .explanation-content h2 {
//             font-size: 18px !important;
//             font-weight: bold !important;
//             margin: 6px 0 3px 0 !important;
//             color: #444 !important;
//             line-height: 1.1 !important;
//           }
//           .explanation-content h3 {
//             font-size: 16px !important;
//             font-weight: bold !important;
//             margin: 4px 0 2px 0 !important;
//             color: #555 !important;
//             line-height: 1.1 !important;
//           }
//           .explanation-content p {
//             font-size: 15px !important;
//             line-height: 1.2 !important;
//             margin: 2px 0 !important;
//             color: #666 !important;
//           }
//           .explanation-content ul, .explanation-content ol {
//             margin: 2px 0 !important;
//             padding-left: 18px !important;
//           }
//           .explanation-content li {
//             font-size: 15px !important;
//             line-height: 1.2 !important;
//             margin: 1px 0 !important;
//             color: #666 !important;
//           }
//           .explanation-content strong {
//             font-weight: bold !important;
//             color: #333 !important;
//           }
//         `}
//       </style>
//       <div style={containerStyles}>
//         <div style={mainContentStyles}>
//           <div style={visualizationSectionStyles}>
//             <FractionInputForm 
//               onSubmit={handleFractionSubmit}
//               initialNumerator={fractionState.numerator}
//               initialDenominator={fractionState.denominator}
//             />
            
//             {fractionState.showVisualization && (
//               <FractionCircle 
//                 numerator={fractionState.numerator} 
//                 denominator={fractionState.denominator} 
//               />
//             )}
//           </div>
          
//           <div style={explanationSectionStyles}>
//             <div className="explanation-content">
//               <ExplanationPanel 
//                 numerator={fractionState.numerator}
//                 denominator={fractionState.denominator}
//                 customContent={explanationContent}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default FractionCircleApp;


import React, { useState, useEffect, useCallback } from 'react';
import { processContent } from '@/app/utils/contentProcessor';

const CircleDisplay = ({ size, isFullCircle = false, numerator, denominator }) => {
  const radius = size * 0.45;
  const center = size / 2;
  const labelRadius = radius * 0.7;

  const getFontSize = () => {
    if (denominator <= 25) return 12;
    if (denominator <= 50) return 10;
    if (denominator <= 100) return 8;
    return 6;
  };

  const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  const getDivisionLines = () => {
    if (isFullCircle) return null;
    const lines = [];
    const angleStep = 360 / denominator;
    
    for (let i = 0; i < denominator; i++) {
      const angle = i * angleStep;
      const radians = (angle - 90) * Math.PI / 180;
      const x2 = center + radius * Math.cos(radians);
      const y2 = center + radius * Math.sin(radians);
      
      lines.push(
        <line
          key={i}
          x1={center}
          y1={center}
          x2={x2}
          y2={y2}
          stroke="black"
          strokeWidth="0.5"
          strokeOpacity="0.5"
        />
      );
    }
    return lines;
  };

  const getSegmentNumbers = () => {
    if (isFullCircle) return null;
    const numbers = [];
    const angleStep = 360 / denominator;
    const fontSize = getFontSize();
    
    for (let i = 0; i < denominator; i++) {
      const angle = i * angleStep + (angleStep / 2);
      const radians = (angle - 90) * Math.PI / 180;
      const x = center + labelRadius * Math.cos(radians);
      const y = center + labelRadius * Math.sin(radians);
      
      numbers.push(
        <text
          key={i}
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="middle"
          style={{ fontSize: `${fontSize}px` }}
        >
          {i + 1}
        </text>
      );
    }
    return numbers;
  };

  const getFilledSegments = () => {
    if (isFullCircle) return null;
    const segments = [];
    const angleStep = 360 / denominator;
    
    for (let i = 0; i < numerator; i++) {
      const startAngle = i * angleStep;
      const endAngle = (i + 1) * angleStep;
      
      const start = polarToCartesian(center, center, radius, endAngle);
      const end = polarToCartesian(center, center, radius, startAngle);
      const largeArcFlag = angleStep <= 180 ? 0 : 1;

      const path = [
        'M', center, center,
        'L', start.x, start.y,
        'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y,
        'Z'
      ].join(' ');
      
      segments.push(
        <path
          key={i}
          d={path}
          fill="#3b82f6"
          fillOpacity="0.3"
        />
      );
    }
    return segments;
  };

  return (
    <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
      {isFullCircle && (
        <div style={{fontSize: '24px', fontWeight: 'bold', textAlign: 'center', marginBottom: '8px'}}>
          {numerator} full circle{numerator > 1 ? 's' : ''}
        </div>
      )}
      <svg width={size} height={size} aria-label={isFullCircle ? `${numerator} whole circles` : `${numerator}/${denominator} fraction circle`}>
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill={isFullCircle ? "#3b82f6" : "white"}
          fillOpacity={isFullCircle ? 0.3 : 1}
          stroke="black"
          strokeWidth="1"
        />
        {getFilledSegments()}
        {getDivisionLines()}
        {getSegmentNumbers()}
      </svg>
    </div>
  );
};

const DataTable = ({ originalNum, originalDenom, normalizedNum, normalizedDenom }) => {
  const decimal = originalNum / originalDenom;
  const percentage = (decimal * 100).toFixed(2);
  
  const tableStyles = {
    width: '100%',
    maxWidth: '600px',
    marginTop: '2rem',
    borderCollapse: 'collapse',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    overflow: 'hidden'
  };

  const thStyles = {
    padding: '12px 24px',
    textAlign: 'left',
    fontSize: '12px',
    fontWeight: '500',
    textTransform: 'uppercase',
    backgroundColor: '#f9fafb',
    color: '#6b7280',
    borderBottom: '1px solid #e5e7eb'
  };

  const tdStyles = {
    padding: '16px 24px',
    fontSize: '14px',
    color: '#111827',
    borderBottom: '1px solid #e5e7eb'
  };

  // The wrapper scrolls sideways on narrow screens, so the table never runs off the page (2026-12-27)
  return (
    <div style={{ width: '100%', maxWidth: '600px', overflowX: 'auto' }}>
    <table style={tableStyles}>
      <thead>
        <tr>
          <th style={thStyles}>Input Fraction</th>
          <th style={thStyles}>Normalized</th>
          <th style={thStyles}>Decimal</th>
          <th style={thStyles}>Percentage</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style={tdStyles}>{originalNum}/{originalDenom}</td>
          <td style={tdStyles}>{normalizedNum}/{normalizedDenom}</td>
          <td style={tdStyles}>{decimal.toFixed(3)}</td>
          <td style={tdStyles}>{percentage}%</td>
        </tr>
      </tbody>
    </table>
    </div>
  );
};

const FractionCircle = ({ numerator, denominator }) => {
  const calculateGCD = (a, b) => {
    return b === 0 ? Math.abs(a) : calculateGCD(b, a % b);
  };

  const gcd = calculateGCD(numerator, denominator);
  const normalizedNumerator = numerator / gcd;
  const normalizedDenominator = denominator / gcd;

  const getSize = () => {
    if (normalizedDenominator <= 25) return 200;
    if (normalizedDenominator <= 50) return 300;
    if (normalizedDenominator <= 100) return 400;
    return 500;
  };

  const wholeCircles = Math.floor(normalizedNumerator / normalizedDenominator);
  const remainingNumerator = normalizedNumerator % normalizedDenominator;
  const size = getSize();

  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%'}}>
      <div style={{display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: '2rem', justifyContent: 'center'}}>
        {wholeCircles > 0 && (
          <div>
            <CircleDisplay size={size} isFullCircle={true} numerator={wholeCircles} />
          </div>
        )}
        {remainingNumerator > 0 && wholeCircles > 0 && (
          <span style={{fontSize: '64px', fontWeight: 'bold', marginBottom: size/2 - 32}}>+</span>
        )}
        {remainingNumerator > 0 && (
          <div>
            <CircleDisplay 
              size={size} 
              numerator={remainingNumerator} 
              denominator={normalizedDenominator} 
            />
          </div>
        )}
      </div>
      <DataTable 
        originalNum={numerator}
        originalDenom={denominator}
        normalizedNum={normalizedNumerator}
        normalizedDenom={normalizedDenominator}
      />
    </div>
  );
};

const FractionInputForm = ({ onSubmit, initialNumerator, initialDenominator }) => {
  const [numerator, setNumerator] = useState(initialNumerator || 1);
  const [denominator, setDenominator] = useState(initialDenominator || 4);
  const [error, setError] = useState('');

  useEffect(() => {
    if (numerator && denominator) {
      if (Number(denominator) === 0) {
        setError('Denominator cannot be zero');
        return;
      }
      
      if (!Number.isInteger(Number(numerator)) || !Number.isInteger(Number(denominator))) {
        setError('Both numerator and denominator must be integers');
        return;
      }
      
      setError('');
      onSubmit(Number(numerator), Number(denominator));
    }
  }, [numerator, denominator, onSubmit]);

  const formStyles = {
    width: '100%',
    maxWidth: '400px',
    marginBottom: '1rem',
    padding: '1rem',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    backgroundColor: '#f9fafb'
  };

  const formContentStyles = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '1rem'
  };

  const inputGroupStyles = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  };

  const labelStyles = {
    fontSize: '14px',
    fontWeight: '500'
  };

  const inputStyles = {
    padding: '0.5rem',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    width: '70px',
    height: '20px'
  };

  const errorStyles = {
    color: 'red',
    fontSize: '14px',
    marginBottom: '0.5rem'
  };

  const presetButtonStyles = {
    padding: '0.25rem 0.5rem',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: '1px solid #2563eb',
    borderRadius: '4px',
    margin: '0.25rem',
    cursor: 'pointer',
    fontWeight: 'bold'
  };

  return (
    <div style={formStyles}>
      <h3 style={{margin: '0 0 0.5rem 0', fontSize: '16px'}}>Input Values Here</h3>
      {error && <div style={errorStyles}>{error}</div>}
      
      <div style={formContentStyles}>
        <div style={inputGroupStyles}>
          <label htmlFor="numerator" style={labelStyles}>Numerator</label>
          <input
            id="numerator"
            type="number"
            value={numerator}
            onChange={(e) => setNumerator(e.target.value)}
            style={inputStyles}
            min="0"
          />
        </div>
        
        <div style={inputGroupStyles}>
          <label htmlFor="denominator" style={labelStyles}>Denominator</label>
          <input
            id="denominator"
            type="number"
            value={denominator}
            onChange={(e) => setDenominator(e.target.value)}
            style={inputStyles}
            min="1"
          />
        </div>
      </div>
      
      <div style={{marginTop: '0.5rem'}}>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.25rem'}}>
          <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(2); }}>1/2</button>
          <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(3); }}>1/3</button>
          <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(2); setDenominator(3); }}>2/3</button>
          <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(4); }}>1/4</button>
          <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(3); setDenominator(4); }}>3/4</button>
          <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(1); setDenominator(5); }}>1/5</button>
          <button type="button" style={presetButtonStyles} onClick={() => { setNumerator(3); setDenominator(5); }}>3/5</button>
        </div>
      </div>
    </div>
  );
};

// Explanation panel, rewritten 2026-12-27 (Line 1).
// Renders on the server (no mount guard): the start state 3/4 is fixed, so
// server and browser agree. Everything is computed from the fraction the tool
// shows. The page feeds `explanations` (same pattern as the other arithmetic
// tools): one note per state, each ending in same-page anchor links, plus
// `labels` - markdown labels for the fact rows, so each row links to its section.
// States (exactly one primary): zero | whole | improper | unit | proper.
// Extra states shown after it: notSimplest (GCD > 1), large (reduced denominator > 25).
export const fractionStateKeys = (numerator, denominator) => {
  const g = gcdOf(numerator, denominator) || 1;
  const rn = numerator / g, rd = denominator / g;
  let primary;
  if (numerator === 0) primary = 'zero';
  else if (numerator % denominator === 0) primary = 'whole';
  else if (numerator > denominator) primary = 'improper';
  else if (rn === 1) primary = 'unit';
  else primary = 'proper';
  const keys = [primary];
  if (numerator > 0 && g > 1) keys.push('notSimplest');
  if (numerator > 0 && rd > 25) keys.push('large');
  return keys;
};

function gcdOf(a, b) {
  return b === 0 ? Math.abs(a) : gcdOf(b, a % b);
}

const ExplanationPanel = ({ numerator, denominator, customContent = null, explanations = null }) => {
  const panelStyles = {
    padding: '20px',
    borderRadius: '8px',
    height: 'fit-content',
    lineHeight: '1.5',
    borderLeft: '4px solid #3b82f6',
    fontFamily: 'Inter, sans-serif',
    background: '#f5f5f5',
    width: '90%',
    boxSizing: 'border-box',
  };
  const h2Style = { fontSize: '22px', fontWeight: '700', margin: '0 0 10px 0', color: '#1e3a8a', fontFamily: 'Inter, sans-serif' };
  const h3Style = { fontSize: '16px', fontWeight: '700', margin: '14px 0 6px 0', color: '#1e40af', fontFamily: 'Inter, sans-serif' };
  const pStyle = { fontSize: '15px', margin: '4px 0', color: '#1f2937', fontFamily: 'Inter, sans-serif' };
  const rowStyle = { display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: '15px', padding: '5px 0', borderBottom: '1px solid #e5e7eb', color: '#1f2937' };
  const valStyle = { fontWeight: '700', color: '#111827', whiteSpace: 'nowrap' };
  const noteStyle = { fontSize: '14.5px', margin: '8px 0 0 0', padding: '10px 12px', background: '#eef4ff', borderRadius: '6px', color: '#1e3a5f', lineHeight: '1.6' };

  const n = numerator, d = denominator;
  const g = gcdOf(n, d) || 1;
  const rn = n / g, rd = d / g;
  const whole = Math.floor(rn / rd), rest = rn % rd;
  const value = n / d;
  const keys = fractionStateKeys(n, d);
  const notes = (explanations && explanations.states) || {};
  const labels = (explanations && explanations.labels) || {};
  const label = (key, fallback) => (labels[key] ? processContent(labels[key]) : fallback);

  let seeing;
  if (keys[0] === 'zero') {
    seeing = `No circle is drawn. ${n}/${d} takes none of the ${d} parts, so its value is 0.`;
  } else if (keys[0] === 'whole') {
    seeing = `One shaded circle labelled "${whole} full circle${whole > 1 ? 's' : ''}". ${n}/${d} = ${whole} exactly, so no part of a circle is left over.`;
  } else if (keys[0] === 'improper') {
    seeing = `A shaded circle for ${whole} whole${whole > 1 ? 's' : ''}, a plus sign, and a circle cut into ${rd} equal parts with ${rest} shaded: ${n}/${d} = ${whole} and ${rest}/${rd}.`;
  } else {
    seeing = `The circle is cut into ${rd} equal parts and ${rn} ${rn === 1 ? 'is' : 'are'} shaded, starting at the top and going clockwise.`;
  }
  if (keys.includes('notSimplest')) {
    seeing += ` You entered ${n}/${d}; the tool divides both numbers by ${g} first, so the picture shows ${rn}/${rd}, the same amount.`;
  }

  const rows = [
    ['simplest', 'Simplest form', `${rn}/${rd}`],
    ['decimal', 'Decimal', `${n} ÷ ${d} ${Number(value.toFixed(3)) === value ? '=' : '≈'} ${Number(value.toFixed(3))}`],
    ['percent', 'Percentage', `${Number((value * 100).toFixed(2)) === value * 100 ? '' : '≈ '}${Number((value * 100).toFixed(2))}%`],
  ];
  if (keys[0] === 'improper') rows.push(['mixed', 'Mixed number', `${whole} ${rest}/${rd}`]);
  if (n > 0) rows.push(['equivalent', 'Equivalent fractions', `${rn * 2}/${rd * 2}, ${rn * 3}/${rd * 3}, ${rn * 4}/${rd * 4}`]);

  return (
    <div style={panelStyles}>
      {customContent && <div style={{ marginBottom: '12px' }}>{processContent(customContent)}</div>}
      <h2 style={h2Style}>Your fraction: {n}/{d}</h2>
      <h3 style={h3Style}>What you see</h3>
      <p style={pStyle}>{seeing}</p>
      <h3 style={h3Style}>The numbers</h3>
      <div>
        {rows.map(([key, text, val]) => (
          <div key={key} style={rowStyle}>
            <span>{label(key, text)}</span>
            <span style={valStyle}>{val}</span>
          </div>
        ))}
      </div>
      {keys.filter((k) => notes[k]).length > 0 && <h3 style={h3Style}>About this case</h3>}
      {keys.filter((k) => notes[k]).map((k) => (
        <div key={k} style={noteStyle}>{processContent(notes[k])}</div>
      ))}
    </div>
  );
};

const FractionCircleApp = ({ explanationContent = null, explanations = null }) => {
  const [fractionState, setFractionState] = useState({
    numerator: 3,
    denominator: 4,
    showVisualization: true
  });

  // useCallback keeps one function across renders. Without it the input form's useEffect
  // (which depends on onSubmit) ran on every render: an endless update loop (2026-12-27).
  const handleFractionSubmit = useCallback((numerator, denominator) => {
    setFractionState({
      numerator,
      denominator,
      showVisualization: true
    });
  }, []);

  const containerStyles = {
    padding: '20px',
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    minHeight: '500px'
  };

  // flexWrap: on narrow screens the explanation moves under the tool instead of running off the screen (2026-12-27)
  const mainContentStyles = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '30px',
    alignItems: 'start'
  };

  const visualizationSectionStyles = {
    flex: '1 1 320px',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    paddingRight: '15px'
  };

  const explanationSectionStyles = {
    flex: '1 1 320px',
    minWidth: 0,
    paddingLeft: '15px',
    borderLeft: '1px solid #e0e0e0'
  };

  return (
    <div style={containerStyles}>
      <div style={mainContentStyles}>
        <div style={visualizationSectionStyles}>
          <FractionInputForm 
            onSubmit={handleFractionSubmit}
            initialNumerator={fractionState.numerator}
            initialDenominator={fractionState.denominator}
          />
          
          {fractionState.showVisualization && (
            <FractionCircle 
              numerator={fractionState.numerator} 
              denominator={fractionState.denominator} 
            />
          )}
        </div>
        
        <div style={explanationSectionStyles}>
          <ExplanationPanel 
            numerator={fractionState.numerator}
            denominator={fractionState.denominator}
            customContent={explanationContent}
            explanations={explanations}
          />
        </div>
      </div>
    </div>
  );
};

export default FractionCircleApp;
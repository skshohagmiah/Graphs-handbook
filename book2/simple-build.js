const fs = require('fs');

console.log('📚 Building Essential Algorithms Handbook...');

// List of files to combine
const files = [
    'cover.html',
    'preface.html',
    'table-of-contents.html',
    'chapter-01.html',
    'chapter-02.html',
    'chapter-03.html',
    'chapter-04.html',
    'chapter-05.html',
    'chapter-06.html',
    'chapter-07.html',
    'chapter-08.html',
    'chapter-09.html',
    'chapter-10.html',
    'chapter-11.html',
    'chapter-12.html',
    'chapter-13.html',
    'chapter-14.html',
    'chapter-15.html',
    'chapter-16.html',
    'chapter-17.html',
    'chapter-18.html',
    'chapter-19.html',
    'chapter-20.html',
    'chapter-21.html',
    'chapter-22.html',
    'chapter-23.html',
    'chapter-24.html',
    'chapter-25.html',
    'chapter-26.html',
    'chapter-27.html',
    'chapter-28.html',
    'chapter-29.html',
    'chapter-30.html',
    'chapter-31.html',
    'chapter-32.html',
    'chapter-33.html',
    'chapter-34.html',
    'chapter-35.html',
    'chapter-36.html',
    'chapter-37.html',
    'chapter-38.html',
    'chapter-39.html',
    'chapter-40.html'
];

let combinedHTML = `<!DOCTYPE html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Essential Algorithms Handbook</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        /* Academic book styling */
        body { 
            font-family: 'Times New Roman', serif; 
            line-height: 1.6;
        }
        
        h1, h2, h3, h4, h5, h6 {
            font-family: 'Times New Roman', serif;
            font-weight: normal;
        }
        
        .academic-content {
            max-width: 750px;
            margin: 0 auto;
            padding: 60px 40px;
        }
        
        .chapter-number {
            font-size: 16px;
            color: #333;
            text-transform: uppercase;
            letter-spacing: 2px;
            margin-bottom: 12px;
            font-weight: bold;
        }
        
        .chapter-title {
            font-size: 32px;
            font-weight: bold;
            color: #000;
            margin-bottom: 40px;
            line-height: 1.2;
        }
        
        .section-title {
            font-size: 22px;
            font-weight: bold;
            color: #1a202c;
            margin: 45px 0 20px 0;
            border-bottom: 2px solid #4299e1;
            padding-bottom: 10px;
        }
        
        .academic-text {
            font-size: 12pt;
            line-height: 1.7;
            color: #2d3748;
            text-align: justify;
            margin-bottom: 14px;
        }
        
        .code-block {
            background-color: #2d2d2d;
            color: #f8f8f2;
            border: 1.5px solid #444;
            border-left: 4px solid #3b82f6;
            border-radius: 6px;
            padding: 16px 20px;
            font-family: 'Fira Code', 'Courier New', monospace;
            font-size: 10pt;
            margin: 20px 0;
            overflow-x: auto;
            white-space: pre;
            line-height: 1.6;
        }
        
        .definition-box {
            border-left: 4px solid #2196f3;
            background-color: #f8f9fa;
            padding: 16px;
            margin: 20px 0;
            font-style: italic;
            border-radius: 4px;
        }
        
        .cover-title {
            font-size: 48px;
            font-weight: normal;
            color: black;
            margin-bottom: 40px;
            line-height: 1.3;
            text-align: center;
        }
        
        .cover-divider {
            width: 128px;
            height: 1px;
            background: black;
            margin: 0 auto 40px auto;
        }
        
        .cover-subtitle {
            font-size: 18px;
            color: black;
            font-weight: 300;
            max-width: 400px;
            line-height: 1.5;
            margin: 0 auto 100px auto;
            text-align: center;
        }
        
        .cover-author {
            font-size: 18px;
            color: black;
            font-weight: normal;
            margin-bottom: 12px;
            text-align: center;
        }
        
        .cover-year {
            font-size: 16px;
            color: black;
            font-weight: 300;
            text-align: center;
        }
        
        .cover-page {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            padding: 0 48px;
            font-family: 'Times New Roman', serif;
        }
        
        .cover-content {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            align-items: center;
            width: 100%;
            max-width: 600px;
        }
        
        .cover-main {
            flex: 2;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }
        
        .cover-footer {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            padding-bottom: 60px;
        }
        
        @media print {
            body {
                font-family: Times, serif !important;
                font-size: 14pt !important;
                line-height: 1.5 !important;
                margin: 0.1in !important;
                color: black !important;
                background: white !important;
            }
            
            .chapter-number {
                font-size: 16pt !important;
                font-weight: bold !important;
                margin: 0 0 6pt 0 !important;
                page-break-before: always;
                page-break-after: avoid;
            }
            
            .chapter-title {
                font-size: 24pt !important;
                font-weight: bold !important;
                margin: 6pt 0 15pt 0 !important;
                page-break-after: avoid;
                page-break-inside: avoid;
            }
            
            .section-title, h2 {
                font-size: 18pt !important;
                font-weight: bold !important;
                margin: 15pt 0 10pt 0 !important;
                page-break-after: avoid;
            }
            
            h3 {
                font-size: 16pt !important;
                font-weight: bold !important;
                margin: 12pt 0 8pt 0 !important;
                page-break-after: avoid;
            }
            
            p, .academic-text {
                margin: 0 0 8pt 0 !important;
                text-align: justify !important;
            }
            
            .code-block {
                font-family: 'Courier New', Courier, monospace !important;
                font-size: 9pt !important;
                line-height: 1.4 !important;
                background-color: #f8f9fa !important;
                color: #2d3748 !important;
                border: 1pt solid #e2e8f0 !important;
                border-left: 3pt solid #3b82f6 !important;
                padding: 12pt 16pt !important;
                margin: 12pt 0 !important;
                page-break-inside: avoid !important;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
            }
            
            .cover-container {
                page-break-inside: avoid !important;
                page-break-after: always !important;
                text-align: center !important;
                padding: 30pt !important;
                min-height: calc(100vh - 60pt) !important;
                display: flex !important;
                flex-direction: column !important;
                justify-content: space-between !important;
            }
            
            .cover-title {
                font-size: 26pt !important;
                font-weight: bold !important;
                margin: 10pt 0 15pt 0 !important;
                line-height: 1.1 !important;
                text-align: center !important;
            }
            
            .cover-subtitle {
                font-size: 14pt !important;
                margin: 0 0 20pt 0 !important;
                line-height: 1.3 !important;
                text-align: center !important;
            }
            
            .cover-author {
                font-size: 16pt !important;
                font-weight: bold !important;
                margin: auto 0 5pt 0 !important;
                text-align: center !important;
            }
            
            .cover-year {
                font-size: 14pt !important;
                margin: 0 !important;
                text-align: center !important;
            }
        }
    </style>
</head>
<body class="font-sans text-gray-800 bg-white">
`;

// Add each file as a separate page
files.forEach((filename, index) => {
    console.log(`✅ Adding ${filename}`);
    const content = fs.readFileSync(filename, 'utf8');
    
    // Extract body content (remove DOCTYPE, html, head, and body tags)
    const bodyMatch = content.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch) {
        let bodyContent = bodyMatch[1];
        
        // Add anchor ID for chapters (skip cover, preface, toc)
        if (filename.startsWith('chapter-')) {
            const chapterNum = filename.match(/chapter-(\d+)/)[1];
            const chapterAnchor = `<div id="ch${parseInt(chapterNum)}"></div>\n`;
            bodyContent = chapterAnchor + bodyContent;
        }
        
        // Add appropriate container classes based on file type
        let containerClass = "min-h-screen";
        if (filename === 'cover.html') {
            containerClass = "cover-page";
        } else {
            containerClass += " academic-content";
        }

        combinedHTML += `
    <div class="${containerClass} ${index > 0 ? 'page-break' : ''}">
        ${bodyContent}
    </div>
        `;
    } else {
        console.log(`❌ File not found: ${filename}`);
    }
});

combinedHTML += `
</body>
</html>`;

// Write combined file
fs.writeFileSync('./ESSENTIAL-ALGORITHMS-HANDBOOK.html', combinedHTML);

console.log('');
console.log('🎉 Essential Algorithms Handbook built!');
console.log('📖 Output: ESSENTIAL-ALGORITHMS-HANDBOOK.html');
console.log(`📏 File size: ${Math.round(combinedHTML.length / 1024)} KB`);
console.log('');
console.log('✨ Features:');
console.log('  📝 Separate files for each section');
console.log('  🎨 Academic book styling');
console.log('  🔗 Clean navigation');
console.log('  🖨️ Print-ready');
console.log('');
console.log('📚 To add more chapters:');
console.log('  1. Create chapter-XX.html files');
console.log('  2. Add them to the files array');
console.log('  3. Run: node simple-build.js');

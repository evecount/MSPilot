
import { promises as fs } from 'fs';
import path from 'path';
import { AppSidebar } from '@/components/AppSidebar';

const caseStudies = [
    {
        id: "travel",
        name: "Travel",
        math: "cos(θ) = (u ⋅ v) / (||u|| ⋅ ||v||)"
    },
    {
        id: "logistics",
        name: "Logistics",
        math: "minimize Σ ||pᵢ₊₁ - pᵢ||"
    },
    {
        id: "retail",
        name: "Retail",
        math: "cos(θ) = (u ⋅ v) / (||u|| ⋅ ||v||)"
    },
    {
        id: "real-estate",
        name: "Real Estate",
        math: "Δv = v₂ - v₁"
    },
    {
        id: "finance",
        name: "Finance",
        math: "Value = P ⋅ V"
    }
];

function Markdown({ content }: { content: string }) {
  const lines = content.split('\n');
  
  const processLine = (line: string) => {
    // This regex handles **bold**, *italic*, _italic_, `code`, and ($...$)
    const parts = line.split(/(\*\*.*?\*\*|\*.*?\*|_.*?_|`.*?`|\(\$.*?\$\))/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      if ((part.startsWith('*') && part.endsWith('*')) || (part.startsWith('_') && part.endsWith('_'))) {
        return <em key={index}>{part.slice(1, -1)}</em>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={index} style={{ backgroundColor: '#e0e0e0', padding: '0.2em 0.4em', borderRadius: '3px' }}>{part.slice(1, -1)}</code>;
      }
      if (part.startsWith('($') && part.endsWith('$)')) {
          return <code key={index} style={{ backgroundColor: '#e0e0e0', padding: '0.2em 0.4em', borderRadius: '3px' }}>{part.slice(2, -2)}</code>;
      }
      return part;
    });
  };

  const elements = [];
  
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    if (line.startsWith('# ')) {
      elements.push(<h1 key={i}>{processLine(line.substring(2))}</h1>);
    } else if (line.startsWith('## ')) {
      elements.push(<h2 key={i}>{processLine(line.substring(3))}</h2>);
    } else if (line.startsWith('### ')) {
      elements.push(<h3 key={i}>{processLine(line.substring(4))}</h3>);
    } else if (line.startsWith('#### ')) {
      elements.push(<h4 key={i}>{processLine(line.substring(5))}</h4>);
    } else if (line.startsWith('> ')) {
      elements.push(<blockquote key={i} style={{borderLeft: '4px solid #ccc', paddingLeft: '1rem', fontStyle: 'italic'}}>{processLine(line.substring(2))}</blockquote>);
    } else if (line.startsWith('---')) {
      elements.push(<hr key={i} />);
    } else if (line.startsWith('* ')) {
        const listItems = [];
        while (i < lines.length && lines[i].trim().startsWith('* ')) {
            listItems.push(<li key={`li-${i}`}>{processLine(lines[i].substring(2))}</li>);
            i++;
        }
        i--;
        elements.push(<ul key={`ul-${i}`}>{listItems}</ul>);
    } else if (line.match(/^\d+\.\s/)) {
        const listItems = [];
        while (i < lines.length && lines[i].match(/^\d+\.\s/)) {
            listItems.push(<li key={`li-${i}`}>{processLine(lines[i].substring(lines[i].indexOf('.') + 2))}</li>);
            i++;
        }
        i--;
        elements.push(<ol key={`ol-${i}`}>{listItems}</ol>);
    } else if (line.startsWith('$$')) {
        const mathLine = line.substring(2, line.length - 2);
        elements.push(<div key={i} style={{fontFamily: 'monospace', textAlign: 'center', margin: '1rem 0', padding: '1rem', backgroundColor: '#eee'}}><code>{mathLine}</code></div>)
    } else if (line.trim().startsWith('|')) {
        const splitRow = (row: string) => {
            const cells = [];
            let currentCell = '';
            let inCode = false;
            for (let char of row) {
                if (char === '`') inCode = !inCode;
                if (char === '|' && !inCode) {
                    cells.push(currentCell.trim());
                    currentCell = '';
                } else {
                    currentCell += char;
                }
            }
            cells.push(currentCell.trim());
            return cells.slice(1, -1);
        }
        
        const headers = splitRow(lines[i]);
        const rows = [];
        let rowIndex = i + 2;
        while(rowIndex < lines.length && lines[rowIndex].trim().startsWith('|')) {
            rows.push(splitRow(lines[rowIndex]));
            rowIndex++;
        }

        elements.push(
            <table key={i} border="1" style={{width: '100%', borderCollapse: 'collapse', margin: '1rem 0'}}>
                <thead>
                    <tr>
                        {headers.map((header, index) => (
                            <th key={index} style={{border: '2px solid #ccc', padding: '0.5rem', textAlign: 'left'}}>{header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, rIndex) => (
                        <tr key={rIndex}>
                            {row.map((cell, cellIndex) => (
                                <td key={cellIndex} style={{border: '2px solid #ccc', padding: '0.5rem'}}>{processLine(cell)}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        );
        i = rowIndex - 1;
    } else {
      if (line.trim() !== '') {
        elements.push(<p key={i}>{processLine(line)}</p>);
      }
    }
  }

  return <div>{elements}</div>;
}


async function getWhitepaperContent() {
    const filePath = path.join(process.cwd(), 'docs', 'whitepaper.md');
    try {
        const fileContent = await fs.readFile(filePath, 'utf8');
        return fileContent;
    } catch (error: any) {
        console.error("Error reading whitepaper:", error);
        // Return a user-friendly error message to be displayed on the page
        return `Error: Could not load the whitepaper content. The file may be missing or unreadable.\n\nDetails: ${error.message}`;
    }
}


export default async function WhitepaperPage() {
    const content = await getWhitepaperContent();

  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>MS Pilot: Exploring Algorithm Creation Through Vector Concepts</h1>
        <p>
          An exploration into the fundamental patterns of thought that power our world.
        </p>

         <div style={{border: '2px solid #000', padding: '1rem', margin: '1rem 0'}}>
          <h3>Cognitive Architecture in Practice</h3>
          <p>
            Each case study is an application of a core mathematical principle.
          </p>
          {caseStudies.map((brief) => (
              <div key={brief.id} style={{display: 'inline-block', border: '2px solid #ddd', padding: '0.5rem', marginRight: '1rem'}}>
                  <strong>{brief.name}:</strong> <code>{brief.math}</code>
              </div>
          ))}
         </div>

        <div style={{border: '2px solid #000', padding: '1rem', marginTop: '1rem'}}>
            <Markdown content={content} />
        </div>
      </main>
    </div>
  );
}

    
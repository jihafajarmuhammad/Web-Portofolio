import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const ProjectDetail = ({ projects }) => {
    const { id } = useParams();
    const project = projects.find(p => p.id === Number(id));
    
    // State to store the list of parsed CSV tables
    const [csvTables, setCsvTables] = useState([]);

    useEffect(() => {
        // NOTE: Ensure your data.js uses 'csvs' (plural) for the array!
        if (project && project.csvs && project.csvs.length > 0) {
            Promise.all(project.csvs.map(url => 
                fetch(url).then(response => response.text())
            )).then(texts => {
                const parsedTables = texts.map(text => 
                    text.split('\n').map(row => row.split(','))
                );
                setCsvTables(parsedTables);
            }).catch(err => console.error("Error fetching CSV data:", err));
        }
    }, [project]);

    useEffect(() => {
        if (project && project.note) {
            setTimeout(() => {
                alert(project.note)
            }, 100);
        }
    }, [project]);

    // Safety Check
    if (!project) {
        return <div style={{ color: "white", padding: "40px" }}>Loading Project #{id}...</div>;
    }

    return (
        <div style={{ 
            minHeight: "100vh", 
            backgroundColor: "#0d1117", 
            color: "#c9d1d9", 
            fontFamily: "monospace", 
            padding: "40px" 
        }}>
            <Link 
                to="/"
                style={{
                    display: "inline-block",
                    background: "transparent",
                    border: "1px solid #30363d",
                    color: "#58a6ff",
                    padding: "10px 20px",
                    textDecoration: "none",
                    borderRadius: "6px",
                    marginBottom: "20px"
                }}
            >
                ← Back to List
            </Link>
            
            <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
                <h1 style={{ color: "#58a6ff", fontSize: "3rem" }}>{project.title}</h1>                
                
                {/*--Video Gallery--*/}
                {project.videos && project.videos.length > 0 && (
                    <div style={{ marginBottom: "40px" }}>
                        <h3 style={{ color: "#f0f6fc", borderBottom: "1px solid #30363d", paddingBottom: "10px"}}>
                            Video Gallery
                        </h3>   
                        <div style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
                            gap: "20px",
                            marginBottom: "20px"
                        }}>
                            {project.videos.map((vid, index) => (
                                <video
                                    key={index}
                                    controls
                                    src={vid}
                                    style={{
                                        width: "100%",
                                        maxHeight: "500px",
                                        backgroundColor: "black",
                                        borderRadius: "8px", 
                                        border: "1px solid #30363d" 
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/*--Image Gallery--*/}
                {project.images && project.images.length > 0 && (
                    <div style={{ marginBottom: "40px" }}>
                        <h3 style={{ color: "#f0f6fc", borderBottom: "1px solid #30363d", paddingBottom: "10px"}}>
                            Project Gallery
                        </h3>   
                        <div style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
                            gap: "20px",
                            marginBottom: "20px"
                        }}>
                            {project.images.map((img, index) => (
                                <img
                                    key={index}
                                    src={img}
                                    style={{
                                        width: "100%", 
                                        height: "auto", 
                                        borderRadius: "8px", 
                                        border: "1px solid #30363d",
                                        objectFit: "cover"
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/*--Tech Details--*/}
                <div style={{ margin: "20px 0" }}>
                    <span style={{ 
                        backgroundColor: "#1f6feb", 
                        color: "white", 
                        padding: "5px 12px", 
                        borderRadius: "20px", 
                    }}>
                        {project.tech}
                    </span>
                </div>

                {/*--Text Details--*/}
                <div style={{ 
                    backgroundColor: "#161b22", 
                    padding: "30px", 
                    borderRadius: "10px", 
                    border: "1px solid #30363d",
                    lineHeight: "1.8",
                    fontSize: "1.1rem"
                }}>
                    <h3>Project Overview</h3>
                    <p>{project.description}</p>
                    <hr style={{ border: "0", borderTop: "1px solid #30363d", margin: "20px 0" }}/>
                    <h3>Technical Details</h3>
                    <p>{project.details || "More details coming soon..."}</p>
                </div>

                {/*--CSV Data--*/}
                {csvTables.length > 0 && (
                    <div style={{ margin: "40px 0", overflowX: "auto" }}> 
                        <h3 style={{ color: "#f0f6fc", borderBottom: "1px solid #30363d", paddingBottom: "10px"}}>
                            CSV Data Logs
                        </h3>

                        {/* FIX: Use 'csvTables' (the data), NOT 'setCsvTables' (the function) */}
                        {csvTables.map((tableData, tableIndex) => (
                            <div key={tableIndex} style={{ marginBottom: "30px" }}>
                                <h4 style={{ color: "#8b949e", marginTop: "20px" }}>
                                    {/* FIX: Removed extra curly brace '}' */}
                                    Previous training Logs #{tableIndex + 1}
                                </h4>
                                <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px", fontSize: "0.9rem"}}>
                                    <thead>
                                        <tr style={{ backgroundColor: "#161b22" }}>
                                            {tableData[0].map((header, index) => (
                                                <th key={index} style={{ border: "1px solid #30363d", padding: "12px", textAlign: "left", color: "#58a6ff" }}>
                                                    {header}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {tableData.slice(1).map((row, rowIndex) => (
                                            row.length > 1 && (
                                                <tr key={rowIndex} style={{ backgroundColor: rowIndex % 2 === 0 ? "#0d1117" : "#161b22" }}>
                                                    {row.map((cell, cellIndex) => (
                                                        <td key={cellIndex} style={{ border: "1px solid #30363d", padding: "10px" }}>
                                                            {cell}
                                                        </td>
                                                    ))}
                                                </tr>
                                            )
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectDetail;
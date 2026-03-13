import { Link } from 'react-router-dom';
// 1. NEW: Import the image file you just saved
import mernLogo from '../assets/mern-logo.png';

const PortfolioUI = ({ projects, status, onSelectProject }) => {
    return (
        <div style={{ 
            minHeight: "100vh", 
            backgroundColor: "#0d1117", 
            color: "#c9d1d9", 
            fontFamily: "monospace", 
            padding: "40px" 
        }}>
            {/* 2. UPDATED HEADER: Made it a flex container to separate left and right */}
            <header style={{ 
                borderBottom: "1px solid #30363d", 
                paddingBottom: "20px", 
                marginBottom: "40px",
                display: "flex",               // Enables Flexbox layout
                justifyContent: "space-between", // Pushes items to opposite sides
                alignItems: "center"             // Aligns them vertically in the middle
            }}>
                {/* LEFT SIDE CONTAINER */}
                <div>
                    <h1 style={{ color: "#58a6ff", margin: 0 }}>JIHA FAJAR MUHAMMAD</h1>
                    <p style={{ color: status.includes("open") ? "#3fb950" : "#f85149", margin: "10px 0 0 0" }}>
                        STATUS: [{status}], and the projects i've worked on are:
                    </p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                    <a
                        href="/cv.pdf"
                        download="Jiha_Fajar_Muhamad_CV.pdf"
                        style={{
                            backgroundColor: "#238636",
                            color: "white",
                            border: "1px solid rgba(240, 246, 252, 0.1)",
                            padding: "8px 16px",
                            textDecoration: "none",
                            borderRadius: "6px",
                            fontWeight: "bold",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "0.9rem"
                        }}
                    >
                        Download CV
                    </a>


                    {/* 3. RIGHT SIDE: The MERN Logo */}
                    <img 
                        src={mernLogo} 
                        alt="MERN Stack Logo" 
                        style={{ 
                            height: "50px", // Set a fixed height so it looks neat
                        }} 
                    />
                </div>

            </header>

            {/* Grid Section (This part is unchanged) */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
                {projects.map((project) => (
                    <div key={project.id} style={{ 
                        backgroundColor: "#161b22", 
                        border: "1px solid #30363d", 
                        borderRadius: "6px", 
                        padding: "20px",
                        display: "flex",
                        flexDirection: "column"
                    }}>
                        <h2 style={{ color: "#f0f6fc", marginTop: 0 }}>{project.title}</h2>
                        
                        <div>
                            <span style={{ 
                                backgroundColor: "#1f6feb", 
                                color: "white", 
                                padding: "2px 8px", 
                                borderRadius: "10px", 
                                fontSize: "0.8rem" 
                            }}>
                                {project.tech}
                            </span>
                        </div>
                        
                        <p style={{ marginTop: "15px", lineHeight: "1.5", flexGrow: 1 }}>
                            {project.description}
                        </p>

                        <Link 
                            to={`/project/${project.id}`}
                            style={{
                                marginTop: "20px",
                                backgroundColor: "#238636",
                                color: "white",
                                border: "none",
                                padding: "10px",
                                textAlign: "center",
                                textDecoration: "none",
                                borderRadius: "6px",
                                fontWeight: "bold",
                                display: "block"
                            }}
                        >
                            Learn More
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PortfolioUI;
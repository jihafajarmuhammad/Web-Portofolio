const myProjects = [
    { 
        id: 1, 
        title: "IoT Flowmeter via Solar panel power", 
        tech: "KiCAD, Node-RED, ESP32", 
        description: "Automated system that detects the debit flow of water and sends the data via Telegram.",
        details: "In this position, at the beginning of my second semester of college, I had the opportunity to participate in an IoT electronics project with seniors and alumni. The project involved creating an electrical panel that could detect water flow in a piping system using a TUF-2000F2 Ultrasonic Flowmeter, powered by a motorcycle battery and a solar panel. The collected data was sent using an ESP32 via the Mosquitto MQTT broker to a web dashboard designed with Node-RED.",
        images: [
            "/images/solarChapter/scFoto1.jpeg",
            "/images/solarChapter/sCFoto2.jpeg",
            "/images/solarChapter/scFoto3.jpeg",
            "/images/solarChapter/scFoto4.jpeg"
        ],
        videos: [
            "/videos/solarChapter/scVideo1.mp4",
        ]
    },
    { 
        id: 2, 
        title: "Industrial Defect Detection", 
        tech: "YOLOv26, FFmpegCV, OpenVINO", 
        description: "Custom model trained on 10,000+ images to detect manufacturing flaws in real-time.",
        details: "In this role I was tasked with creating a computer vision model that was tasked with detecting customs stickers in a product and classifying the product's quality as 'cukai1' and 'cukai2' as a boolean logic that determines the shape of a product. I used many computer vision models from Ultralytics YOLO (You Only Look Once) models consisting of YOLOv8, v11 and the latest model v26. To deploy the inference model we used an Industrial Mini PC G31F with Ubuntu 22.04 LTS OS on site and monitored the data via the Web, for remote maintenance we used Anydesk.",
        note: "This Project has a Perpetual Non Disclosure Agreement so i cannot display any background details, only methods and results.",
        images: [
            "/images/defect/defectFoto1.png",
            "/images/defect/defectFoto2.png",
            "/images/defect/defectFoto3.png",
            "/images/defect/defectFoto4.png",
            "/images/defect/defectFoto5.jpg",
            "/images/defect/defectFoto6.jpeg"
        ],
        csvs: [
            "/data/resultDefect1.csv",
            "/data/resultDefect2.csv",
        ]
    
    },
    { 
        id: 3, 
        title: "Object Avoidance Robot", 
        tech: "Arduino Mega, C++, Ultrasonic", 
        description: "Autonomous rover that navigates environments using HC-SR04 sensors and servo steering.",
        details: "For this project i was staffed as Robotics mentor for Juniors by Physics Student Association of UIN Jakarta (HIMAFI UINJKT) and for its final project me and my juniors decide to make a object avoidance robot using HC-SR04 sensor, L298n motor driver, a single sg90 servo, 2 DC motors and a three wheel robot chasis. All of them combined makes a object avoidance robot using a 12Volt powersupply as its main source of energy.",
        images: [
            "/images/objectRobot/roboFoto1.jpeg",
            "/images/objectRobot/roboFoto2.jpeg",
            "/images/objectRobot/roboFoto3.jpeg",
            "/images/objectRobot/roboFoto4.jpeg"
        ],
        videos: [
            "/videos/objectRobot/roboVideo1.mp4",
            "/videos/objectRobot/roboVideo2.mp4"
        ],
    },
    { 
        id: 4, 
        title: "WiFI CCTV Streamer Platform", 
        tech: "FastAPI, Uvicorn, FFmpegCV", 
        description: "Web platform to process and stream augmented video feeds with low latency.",
        details: "In this project i had the opportunity to join a mini-hackathon competition with my friends we made an application called 'Kyuantum' that is used to stream a WiFi CCTV camera by putting its RTSP link via FFmpegCV, in this competition i was tasked to make the raw backend for the app and testing its input & output VideoCaptureStream() where me and my team won 1st place in the theme of IoT Smart City "
    },
];

// This line is essential! It exports the data.
module.exports = myProjects;
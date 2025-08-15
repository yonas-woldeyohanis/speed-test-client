import React, { useState, useEffect } from 'react';
import './App.css';

// --- Icon Components --- (No changes here)
const RefreshIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>
);
const QuestionIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"></path></svg>
);
const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="24" height="24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-1.5c-.83 0-1 .17-1 .5V12h3l-.5 3h-2.5v6.8c4.56-.93 8-4.96 8-9.8z"></path></svg>
);
const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="24" height="24"><path d="M12 2C8.7 2 8.3 2.02 7.1 2.07c-1.2.05-2.07.27-2.8.57-.75.3-1.4.7-2.08 1.38S.92 5.57.62 6.3c-.3.73-.52 1.6-.57 2.8C.02 10.3 0 10.7 0 12s.02 1.7.07 2.9c.05 1.2.27 2.07.57 2.8.3.75.7 1.4 1.38 2.08s1.33.78 2.08 1.08c.73.3 1.6.52 2.8.57 1.2.05 1.6.07 4.9.07s3.7-.02 4.9-.07c1.2-.05 2.07-.27 2.8-.57.75-.3 1.4-.7 2.08-1.38s.78-1.33 1.08-2.08c.3-.73-.52-1.6.57-2.8.05-1.2.07-1.6.07-4.9s-.02-3.7-.07-4.9c-.05-1.2-.27-2.07-.57-2.8-.3-.75-.7-1.4-1.38-2.08S18.43.92 17.7.62c-.73-.3-1.6-.52-2.8-.57C13.7 2.02 13.3 2 12 2zm0 2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.27 2.18.42.48.18.82.38 1.15.7.33.33.52.67.7 1.15.15.38.37.99.42 2.18.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.27 1.8-.42 2.18-.18.48-.38.82-.7 1.15-.33.33-.67.52-1.15-.7-.38.15-.99.37-2.18.42-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.27-2.18-.42-.48-.18-.82-.38-1.15-.7-.33-.33-.52-.67-.7-1.15-.15-.38-.37-.99-.42-2.18C2.01 15.58 2 15.2 2 12s.01-3.58.07-4.85c.05-1.17.27-1.8.42-2.18.18-.48.38.82.7-1.15.33-.33.67.52 1.15-.7.38-.15.99.37 2.18-.42C8.42 2.01 8.8 2 12 2zm0 5a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6zm6.5-9.75a1.25 1.25 0 100-2.5 1.25 1.25 0 000 2.5z"></path></svg>
);
const TelegramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="24" height="24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.69 6.33l-1.4 6.5c-.14.65-.54.81-1.08.5l-2.13-1.57-1.04 1c-.11.1-.2.2-.4.2s-.29-.1-.4-.2l.14-2.21 3.9-3.55c.17-.15-.05-.24-.28-.09l-4.85 3.03-2.08-.65c-.64-.2-.68-.62.14-.91l8.3-3.23c.53-.2 1 .0 1.08.52z"></path></svg>
);
const GithubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="24" height="24"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.72c0 .27.18.58.69.48C19.13 20.17 22 16.42 22 12c0-5.52-4.48-10-10-10z"></path></svg>
);


function App() {
  const [downloadSpeed, setDownloadSpeed] = useState(0);
  const [uploadSpeed, setUploadSpeed] = useState(0);
  const [isTesting, setIsTesting] = useState(true);
  const [testComplete, setTestComplete] = useState(false);
  const [showMoreInfo, setShowMoreInfo] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [statusMessage, setStatusMessage] = useState("Testing Download Speed...");

  // --- UPLOAD TEST LOGIC ---
  const runUploadTest = (callback) => {
    setStatusMessage("Testing Upload Speed...");
    const dataSizeInMB = 15;
    const data = new Blob([new ArrayBuffer(dataSizeInMB * 1024 * 1024)], { type: 'application/octet-stream' });
    
    const startTime = new Date().getTime();
    fetch(`${process.env.REACT_APP_API_URL}/api/upload`, {
        method: 'POST',
        body: data,
    }).then(response => {
        const endTime = new Date().getTime();
        const durationInSeconds = (endTime - startTime) / 1000;
        const fileSizeInBits = data.size * 8;
        const speedBps = fileSizeInBits / durationInSeconds;
        const speedMbps = (speedBps / 1000 / 1000).toFixed(2);
        setUploadSpeed(speedMbps);
        if (callback) callback();
    }).catch(error => {
        console.error("Upload test error:", error);
        if (callback) callback();
    });
  };

  // --- DOWNLOAD TEST LOGIC ---
  const runDownloadTest = (callback) => {
    setStatusMessage("Testing Download Speed...");
    const xhr = new XMLHttpRequest();
    const startTime = new Date().getTime();
    let finalSpeed = 0;

    xhr.open('GET', `${process.env.REACT_APP_API_URL}/api/download`, true);
    xhr.responseType = 'blob';

    xhr.onprogress = (event) => {
      if (event.lengthComputable) {
        const currentTime = new Date().getTime();
        const durationInSeconds = (currentTime - startTime) / 1000;
        if (durationInSeconds < 0.2) return;

        const bitsLoaded = event.loaded * 8;
        const speedBps = bitsLoaded / durationInSeconds;
        const speedMbps = (speedBps / 1000 / 1000);
        
        finalSpeed = Math.round(speedMbps);
        setDownloadSpeed(finalSpeed);
      }
    };

    xhr.onload = () => {
      setDownloadSpeed(finalSpeed);
      if (callback) callback();
    };
    
    xhr.onerror = () => {
      console.error("Download test error.");
      if (callback) callback();
    }

    xhr.send();
  };

  // --- MAIN TEST CONTROLLER ---
  const startTest = () => {
    setIsTesting(true);
    setTestComplete(false);
    setShowMoreInfo(false);
    setShowAbout(false); // <-- ADDED: Reset about panel on new test
    setDownloadSpeed(0);
    setUploadSpeed(0);

    runDownloadTest(() => {
        runUploadTest(() => {
            setIsTesting(false);
            setTestComplete(true);
            setStatusMessage("Your Internet speed is");
        });
    });
  };

  useEffect(() => {
    startTest();
  }, []);

  // --- MODIFIED TOGGLE FUNCTION ---
  const toggleMoreInfo = () => {
    setShowMoreInfo(!showMoreInfo);
    setShowAbout(false); // Hide about panel if it's open
  };

  // --- ADDED: NEW TOGGLE FUNCTION FOR ABOUT PANEL ---
  const toggleAbout = () => {
    setShowAbout(!showAbout);
    setShowMoreInfo(false); // Hide more info panel if it's open
  };

  return (
    <div className="App">
      <div className="container">
        {/* ADDED: Conditional rendering for the main UI */}
        {!showAbout && (
            <>
                <div className="title">{statusMessage}</div>

                <div className="speed-display">
                <span className="speed-value">{downloadSpeed}</span>
                <div className="unit-container">
                    <span className="speed-unit">Mbps</span>
                    {testComplete && (
                    <button className="refresh-btn" onClick={startTest}>
                        <RefreshIcon />
                    </button>
                    )}
                </div>
                </div>
                
                <button className="show-more-btn" onClick={toggleMoreInfo} disabled={isTesting}>
                {showMoreInfo ? 'Hide more info' : 'Show more info'}
                </button>

                {showMoreInfo && (
                    <div className="more-info-panel">
                        <h3>More Information</h3>
                        <div className="info-row">
                            <span>Upload Speed</span>
                            <span>{uploadSpeed} Mbps</span>
                        </div>
                    </div>
                )}
            </>
        )}

        {/* ADDED: Conditional rendering for the About panel */}
        {showAbout && (
          <div className="about-panel">
            <article>
              <h2>What is this site measuring?</h2>
              <p>
                This speed test gives you an estimate of your current Internet speed. 
                You will generally be able to get this speed from leading Internet services, 
                which use globally distributed servers.
              </p>
            </article>
            <article>
              <h2>Why focus primarily on download speed?</h2>
              <p>
                Download speed is most relevant for people who are consuming content on the Internet, 
                and we want this test to be a very simple and fast speed test.
              </p>
            </article>
            <article>
              <h2>About the Developer</h2>
              <p>
                This website was developed by <strong>Yonas Weldeyohannis</strong>, a passionate software developer dedicated to creating clean,
                efficient, and user-friendly web applications.
              </p>
            </article>
          </div>
        )}
        
        <div className="social-icons">
        
          <button onClick={toggleAbout} className="icon-link question-mark"><QuestionIcon /></button>
          <a href="https://web.facebook.com/profile.php?id=100090618908769" className="icon-link"><FacebookIcon /></a>
          <a href="https://www.instagram.com/yonaswjon" className="icon-link"><InstagramIcon /></a>
          <a href="https://t.me/jonas_wjohn" className="icon-link"><TelegramIcon /></a>
          <a href="https://github.com/yonas-woldeyohanis" className="icon-link"><GithubIcon /></a>
        </div>
      </div>

      <footer className="footer">
        Powered by YONAS WLDEYOHANNIS
      </footer>
    </div>
  );
}

export default App;
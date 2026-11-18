import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown"; //  so that gemini replies look nice

// From Turners
import iconShieldedLogo from "./assets/shielded.co.nz.png";
import turnersLogoHeader from "./assets/turners-logo.png";

// From https://fontawesome.com/search?q=account&ic=free-collection
import iconBranchDetails from "./assets/branch.svg";
import iconFacebook from "./assets/facebook.svg";
import iconMail from "./assets/mail.svg";
import iconInstagram from "./assets/instagram.svg";
import userIcon from "./assets/user.svg";
import phoneIcon from "./assets/phone.svg";
import locationIcon from "./assets/location.svg";
import placeholderContent from "./assets/Placeholder.png";

export default function App() {





  // ========================== Chatbox Logic ==========================
  const [message, setMessage] = useState(""); // textbox content - start as empty to show placeholder
  // We put every message into a state variable, message is given an ID. First chat is ID 0 which is the opening message. 
  const [conversation, setConversation] = useState(
    [
      { 
        id: 0, 
        sender: "Tina", 
        text: "Hello, I'm Tina. I help you to choose right insurance policy. May I ask you a few personal questions to make sure I recommend the best policy for you?" 
      },
    ]
  );
  const [loading, setLoading] = useState(false);  // This will prevent reply from user while waiting for Tina. Start as false.
  const [error, setError] = useState(""); // Error starting as empty

  // Auto-scroll. Makes sure that the bottom of the transcript is the newest message or the loading message.
  const transcriptRef = useRef(null); 
  useEffect(() => {
    transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
  }, [conversation, loading]);


  // Helper function to add messages to conversation array. Everytime a new message is added, it adds to the array which is then show on transcript. 
  function appendToConversation(sender, text) {
    setConversation((prev) => [
      ...prev,
      { id: prev.length, sender: sender, text: text },
    ]);
  }

  // Startover button to reset chatbox.
  function startOver ()
  {
    setConversation([{ id: 0, sender: "Tina", text: "Hello, I'm Tina. I help you to choose right insurance policy. May I ask you a few personal questions to make sure I recommend the best policy for you?" },])
    setMessage("");
    setError("");
  }

  // Ran whenever Submit is pressed
  async function handleSubmit(e) 
  {
    
    e.preventDefault();                 // Prevent the entire page from reloading wehn submit is pressed.
    const answer = message.trim();      // Trim (remove) space before and after message. Basically prevents           hi          and just makes it hi
    // if (answer === "")  { return; }  // Don't proceed if answer is just space.
    if (!answer) return; 


    // Make a new array for all of the messages including new answer. For frontend.
    const updatedConversation = 
    [
      ...conversation,
      { id: conversation.length, sender: "Me", text: answer },
    ];
    // Same as above but this one is for backend in its own format
    const messages = updatedConversation.map((msg) => ({
      role: msg.sender === "Tina" ? "chatbot" : "user",
      text: msg.text,
    }));

    setConversation(updatedConversation);   // Show user reply to chatbox.
    setMessage("");                         // Empty the textbox after submit
    setError("");                           // Clear any errors
    setLoading(true);                       // Loading state on so stuff that cant be done while loading cant be done.

    try {
      // Send (POST) data to backend then wait for reply. Header tells backend its JSON. body converts object into JSON
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messages }), 
      });

      // Read reply expect it to be JSON. Convert JSON back to object. If its not JSON means server is probably down 
      const data = await response.json().catch(() => ({}));
      // If server is actually down or backend sent an error, show error.
      if (!response.ok) {
        throw new Error(
          data.error || "The server is not responding. Is the backend running?",
        );
      }

      appendToConversation("Tina", data.reply);
      // If the above fails, caught by error below. 
    } catch (err) {
      setConversation(conversation);  // Removes users reply
      setMessage(answer);             // Adds it back to the textbox field (normally clears if successful)
      setError(err.message);          // Show error message
    } finally {
      setLoading(false);              // Hide the typing message / blocker to do anything else. Runs wether or not error is hit.
    }
  }


  // type something = save to message so textbox shows and we can submit. As we added value=message for our code.
  function handleMessageChange(e) {
    setMessage(e.target.value);
  }


















  return (
    <>
      {/* VVV ========================== VVV Not necessary for the mission VVV ========================== VVV */}
      {/* VVV ========================== VVV Not necessary for the mission VVV ========================== VVV */}
      <navbar>
        {/* Same as turners */}
        <h4>
          <a href="https://www.turners.co.nz/?activetab=carsearch" target="_blank" > Cars </a>
          <a href="https://www.turners.co.nz/Trucks-Machinery/?" target="_blank" > Trucks & Machinery </a>
          <a href="https://www.turners.co.nz/Damaged-Vehicles/?" target="_blank" > Damaged & End of Life </a>
          <a href="https://www.turners.co.nz/motorcycles-scooters/?sortorder=0&pagesize=20&pageno=1" target="_blank" > Motorcycles </a>
          <a href="https://www.turners.co.nz/General-Goods/?" target="_blank"> Buses, Caravans & Motorhomes </a>
          <a href="https://www.turners.co.nz/buses-caravans/?sortorder=7&pagesize=20&pageno=1" target="_blank" > Boats & Marine </a>
          <a href="#">Tina - Insurance Chatbot</a>
        </h4>
      </navbar>
      <header>
        <a href="#" target="_blank">
          <img src={turnersLogoHeader} alt="Turners Logo" className="headerLogo" />
        </a>
        <a href="https://www.turners.co.nz/Login/?ReturnUrl=/Cars/finance-insurance/car-insurance/" target="_blank" >
          <img src={userIcon} alt="User Icon" className="HeaderIcons"></img> LOGIN </a>
        <span> OR </span>
        <a href="https://www.turners.co.nz/Login/Registration/" target="_blank"> REGISTER </a>
        <span className="phoneNumber">
          <img src={phoneIcon} alt="Phone Icon" className="HeaderIcons"></img>
          0800 887 637
        </span>
        <a className="findUs" href="https://www.turners.co.nz/Company/Branches/" target="_blank" >
          <img src={locationIcon} alt="Location Icon" className="HeaderIcons" ></img> Find Us 
        </a>
      </header>
      <nav className="menubar">
        <div>
          <span>Find a Car</span>
          <span>How to Buy</span>
          <span>Spell your car</span>
          <span>Finance & Insurance</span>
          <span>Mobile Servicing</span>
        </div>
        <div>
          <span>Auctions</span>
          <span>More Info</span>
        </div>
      </nav>
      <br/><br/><br/><br/><br/>
      {/* ^^^ ========================== ^^^ Not necessary for the mission ^^^ ========================== ^^^ */}
      {/* ^^^ ========================== ^^^ Not necessary for the mission ^^^ ========================== ^^^ */}




      {/* ========================== AI Chatbox FE (Tina) ========================== */}
      <main>
        <div className="ai-interviewer">
          <form onSubmit={handleSubmit}>
            <h2>Tina - AI Insurance Policy Assistant</h2>
            {/* Transcript to show on the transcript box */}
            {/* Everytime setConversation takes place .map is ran again to add the new message */}
            <div className="transcript" ref={transcriptRef}>
              {conversation.map((msg) => (
                <div key={msg.id} className={msg.sender === "Me" ? "me" : ""}>
                  <strong>{msg.sender}: </strong>
                  <ReactMarkdown>{msg.text}</ReactMarkdown> 
                </div>
              ))}
              {loading && <p className="thinking">Tina is typing...</p>}               {/* Show this only while waiting for Tina */}
            </div>
            {error && <p className="error">{error}</p>}
            <div className="inputField">
              <textarea
                rows={2}
                placeholder="Type your message here"
                value={message}
                onChange={handleMessageChange}
                disabled={loading}      // added by Nikhil previously, can't type while waiting
                required
              />
              <button type="submit" disabled={loading}> Submit </button>               {/* Disabled while waiting for Tina */}
              <button type="button" onClick={startOver} disabled={loading}> Start Again </button>
            </div>
          </form>
        </div>
      </main>





      {/* VVV ========================== VVV Not necessary for the mission VVV ========================== VVV */}
      {/* VVV ========================== VVV Not necessary for the mission VVV ========================== VVV */}
      <br/><br/><br/><br/><br/>
      {/* <img src={placeholderContent} className="placeholder-content"></img> */}
      <footer>
        {/* Footer Icons taken from https://fontawesome.com/ as we can't seem to download them directly from turners website.*/}
        {/* Need to figure out how to turn the icons red. */}
        <p>(C) 2026 Turners Auctions. All Rights Reserved.</p>
        <a href="https://www.turners.co.nz/Company/Branches/" target="_blank">
          <img src={iconBranchDetails} alt="House icon"></img>
          Branch Details
        </a>
        <a href="http://www.facebook.com/turnersNZ" target="_blank">
          <img src={iconFacebook} alt="Facebook icon"></img>
          Facebook
        </a>
        <a href="https://www.turners.co.nz/Company/email-alerts/email-newsletters/" target="_blank" >
          <img src={iconMail} alt="Newsletter icon"></img>
          Newsletter
        </a>
        <a href="https://www.turners.co.nz/Company/email-alerts/email-alerts/" target="_blank" >
          <img src={iconMail} alt="Email icon"></img>
          Email Alerts
        </a>
        <a href="https://www.instagram.com/turners_cars" target="_blank">
          <img src={iconInstagram} alt="Instagram icon"></img>
          Instagram
        </a>
        <img src={iconShieldedLogo} alt="Women's Refuge Shield"></img>
      </footer>
      {/* ^^^ ========================== ^^^ Not necessary for the mission ^^^ ========================== ^^^ */}
      {/* ^^^ ========================== ^^^ Not necessary for the mission ^^^ ========================== ^^^ */}
    </>
  );
}

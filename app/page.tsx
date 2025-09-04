"use client";

import { useState, useEffect } from "react";
import { db } from "../lib/firebase";
import { collection, doc, setDoc } from "firebase/firestore";
import { generateSlug } from "../utility/slug";

// ✅ Helper function to check if URL is valid
function isValidUrl(str: string) {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}

export default function HomePage() {
  const [url, setUrl] = useState("");
  const [slug, setSlug] = useState("");
  const [customBase, setCustomBase] = useState("");
  const [origin, setOrigin] = useState("");
  const [isGenerated, setIsGenerated] = useState(false);
  const [slugPrefix, setSlugPrefix] = useState(""); // ✅ new state for user prefix

  // ✅ get window.location.origin safely (only on client)
  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!url) {
      alert("Please enter a YouTube URL");
      return;
    }

    // ✅ Generate random slug
    const randomPart = generateSlug();
    const finalSlug = slugPrefix.trim()
      ? `${slugPrefix.trim()}-${randomPart}`
      : randomPart;

    // ✅ Save slug + original URL to Firestore
    await setDoc(doc(collection(db, "urls"), finalSlug), {
      slug: finalSlug,
      url: url,
      createdAt: new Date(),
    });

    setSlug(finalSlug);
    setIsGenerated(true);
  };

  const finalBaseUrl = customBase.trim() !== "" ? customBase.trim() : origin;
  const customBaseValid =
    customBase.trim() === "" ? true : isValidUrl(customBase.trim());

  // Reset state if inputs change
  useEffect(() => {
    if (isGenerated) {
      setIsGenerated(false);
    }
  }, [url, customBase, slugPrefix]);

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>YouTube Redirector 🔗</h1>

      <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
        {/* YouTube URL Input */}
        <input
          type="text"
          placeholder="Paste YouTube URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{
            padding: "0.5rem",
            width: "300px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            marginBottom: "10px",
          }}
        />
        <br />

        {/* Slug Prefix Input */}
        <input
          type="text"
          placeholder="Custom Slug Prefix (optional, e.g. codewithharry)"
          value={slugPrefix}
          onChange={(e) => setSlugPrefix(e.target.value)}
          style={{
            padding: "0.5rem",
            width: "300px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            marginBottom: "10px",
          }}
        />
        <br />

        {/* Custom Base URL Input */}
        <input
          type="text"
          placeholder="Custom Base URL (optional, e.g. https://mydomain.com)"
          value={customBase}
          onChange={(e) => setCustomBase(e.target.value)}
          style={{
            padding: "0.5rem",
            width: "300px",
            border: "1px solid #ccc",
            borderRadius: "6px",
          }}
        />
        {!customBaseValid && customBase.trim() !== "" && (
          <p style={{ color: "red", fontSize: "0.9rem", marginTop: "5px" }}>
            ⚠️ Invalid base URL, clicking the link will open original YouTube
            link instead.
          </p>
        )}
        <br />

        <button
          type="submit"
          style={{
            marginTop: "1rem",
            padding: "0.5rem 1rem",
            border: "none",
            backgroundColor: "#0070f3",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Generate
        </button>
      </form>

      {/* Show generated short link */}
      {isGenerated && slug && finalBaseUrl && (
        <div style={{ marginTop: "1rem" }}>
          <p>🎉 Your short link :</p>
          <a
            href={`${finalBaseUrl}/${slug}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (!customBaseValid) {
                e.preventDefault(); // stop broken link
                window.open(url, "_blank"); // open original YouTube
              }
            }}
            style={{ color: "blue", textDecoration: "underline" }}
          >
            {`${finalBaseUrl}/${slug}`}
          </a>
          <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "0.5rem" }}>
            Redirects to: {url}
          </p>
        </div>
      )}
    </main>
  );
}













// "use client";

// import { useState, useEffect } from "react";
// import { db } from "../lib/firebase";
// import { collection, doc, setDoc } from "firebase/firestore";
// import { generateSlug } from "../utility/slug";

// // ✅ Helper function to check if URL is valid
// function isValidUrl(str: string) {
//   try {
//     new URL(str);
//     return true;
//   } catch {
//     return false;
//   }
// }

// export default function HomePage() {
//   const [url, setUrl] = useState("");
//   const [slug, setSlug] = useState("");
//   const [customBase, setCustomBase] = useState("");
//   const [origin, setOrigin] = useState("");
//   const [isGenerated, setIsGenerated] = useState(false);

//   // ✅ get window.location.origin safely (only on client)
//   useEffect(() => {
//     if (typeof window !== "undefined") {
//       setOrigin(window.location.origin);
//     }
//   }, []);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!url) {
//       alert("Please enter a YouTube URL");
//       return;
//     }

//     const newSlug = generateSlug();

//     // ✅ Save slug + original URL to Firestore
//     await setDoc(doc(collection(db, "urls"), newSlug), {
//       slug: newSlug,
//       url: url,
//       createdAt: new Date(),
//     });

//     setSlug(newSlug);
//     setIsGenerated(true);
//   };

//   const finalBaseUrl = customBase.trim() !== "" ? customBase.trim() : origin;
//   const customBaseValid =
//     customBase.trim() === "" ? true : isValidUrl(customBase.trim());

//   // Reset state if URL or custom base changes
//   useEffect(() => {
//     if (isGenerated) {
//       setIsGenerated(false);
//     }
//   }, [url, customBase]);

//   return (
//     <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
//       <h1>YouTube Redirector 🔗</h1>

//       <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
//         {/* YouTube URL Input */}
//         <input
//           type="text"
//           placeholder="Paste YouTube URL..."
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//           style={{
//             padding: "0.5rem",
//             width: "300px",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//             marginBottom: "10px",
//           }}
//         />
//         <br />

//         {/* Custom Base URL Input */}
//         <input
//           type="text"
//           placeholder="Custom Base URL (optional, e.g. https://mydomain.com)"
//           value={customBase}
//           onChange={(e) => setCustomBase(e.target.value)}
//           style={{
//             padding: "0.5rem",
//             width: "300px",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//           }}
//         />
//         {!customBaseValid && customBase.trim() !== "" && (
//           <p style={{ color: "red", fontSize: "0.9rem", marginTop: "5px" }}>
//             ⚠️ Invalid base URL, clicking the link will open original YouTube
//             link instead.
//           </p>
//         )}
//         <br />

//         <button
//           type="submit"
//           style={{
//             marginTop: "1rem",
//             padding: "0.5rem 1rem",
//             border: "none",
//             backgroundColor: "#0070f3",
//             color: "white",
//             borderRadius: "6px",
//             cursor: "pointer",
//           }}
//         >
//           Generate
//         </button>
//       </form>

//       {/* Show generated short link */}
//       {isGenerated && slug && finalBaseUrl && (
//         <div style={{ marginTop: "1rem" }}>
//           <p>🎉 Your short link :</p>
//           <a
//             href={`${finalBaseUrl}/${slug}`}
//             target="_blank"
//             rel="noopener noreferrer"
//             onClick={(e) => {
//               if (!customBaseValid) {
//                 e.preventDefault(); // stop broken link
//                 window.open(url, "_blank"); // open original YouTube
//               }
//             }}
//             style={{ color: "blue", textDecoration: "underline" }}
//           >
//             {`${finalBaseUrl}/${slug}`}
//           </a>
//           <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "0.5rem" }}>
//             Redirects to: {url}
//           </p>
//         </div>
//       )}
//     </main>
//   );
// }








// =====================================================
// "use client";

// import { useState, useEffect } from "react";
// import { db } from "../lib/firebase";
// import { collection, doc, setDoc } from "firebase/firestore";
// import { generateSlug } from "../utility/slug";

// export default function HomePage() {
//   const [url, setUrl] = useState("");
//   const [slug, setSlug] = useState("");
//   const [customBase, setCustomBase] = useState("");
//   const [origin, setOrigin] = useState("");
//   const [isGenerated, setIsGenerated] = useState(false); // Track if link was generated

//   useEffect(() => {
//     if (typeof window !== "undefined") {
//       setOrigin(window.location.origin);
//     }
//   }, []);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (!url) {
//       alert("Please enter a YouTube URL");
//       return;
//     }

//     const newSlug = generateSlug();

//     await setDoc(doc(collection(db, "urls"), newSlug), {
//       slug: newSlug,
//       url: url,
//       createdAt: new Date(),
//     });

//     setSlug(newSlug);
//     setIsGenerated(true); // Mark as generated
//   };

//   const finalBaseUrl = customBase.trim() !== "" ? customBase.trim() : origin;

//   // Reset the generated state if URL or custom base changes after generation
//   useEffect(() => {
//     if (isGenerated) {
//       setIsGenerated(false);
//     }
//   }, [url, customBase]);

//   return (
//     <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
//       <h1>YouTube Redirector 🔗</h1>

//       <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
//         <input
//           type="text"
//           placeholder="Paste YouTube URL..."
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//           style={{
//             padding: "0.5rem",
//             width: "300px",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//             marginBottom: "10px",
//           }}
//         />
//         <br />

//         <input
//           type="text"
//           placeholder="Custom Base URL (optional, e.g. https://mydomain.com)"
//           value={customBase}
//           onChange={(e) => setCustomBase(e.target.value)}
//           style={{
//             padding: "0.5rem",
//             width: "300px",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//           }}
//         />
//         <br />

//         <button
//           type="submit"
//           style={{
//             marginTop: "1rem",
//             padding: "0.5rem 1rem",
//             border: "none",
//             backgroundColor: "#0070f3",
//             color: "white",
//             borderRadius: "6px",
//             cursor: "pointer",
//           }}
//         >
//           Generate
//         </button>
//       </form>

//       {isGenerated && slug && finalBaseUrl && (
//         <div style={{ marginTop: "1rem" }}>
//           <p>🎉 Your short link :</p>
//           <a
//             href={`${finalBaseUrl}/${slug}`}
//             target="_blank"
//             rel="noopener noreferrer"
//             style={{ color: "blue", textDecoration: "underline" }}
//           >
//             {`${finalBaseUrl}/${slug}`}
//           </a>
//           <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "0.5rem" }}>
//             Redirects to: {url}
//           </p>
//         </div>
//       )}
//     </main>
//   );
// }














// "use client";

// import { useState, useEffect } from "react";
// import { db } from "../lib/firebase";
// import { collection, doc, setDoc } from "firebase/firestore";
// import { generateSlug } from "../utility/slug";

// export default function HomePage() {
//   const [url, setUrl] = useState("");
//   const [slug, setSlug] = useState("");
//   const [customBase, setCustomBase] = useState(""); // user input
//   const [origin, setOrigin] = useState(""); // ✅ actual window.origin from browser

//   // ✅ Run only in browser
//   useEffect(() => {
//     if (typeof window !== "undefined") {
//       setOrigin(window.location.origin);
//     }
//   }, []);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     // ✅ Generate random slug
//     const newSlug = generateSlug();

//     // ✅ Save slug + URL in Firestore
//     await setDoc(doc(collection(db, "urls"), newSlug), {
//       slug: newSlug,
//       url: url,
//       createdAt: new Date(),
//     });

//     setSlug(newSlug);
//   };

//   // ✅ Final base URL (user input > browser origin)
//   const finalBaseUrl =
//     customBase.trim() !== "" ? customBase.trim() : origin;

//   return (
//     <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
//       <h1>YouTube Redirector 🔗</h1>

//       <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
//         {/* YouTube URL Input */}
//         <input
//           type="text"
//           placeholder="Paste YouTube URL..."
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//           style={{
//             padding: "0.5rem",
//             width: "300px",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//             marginBottom: "10px",
//           }}
//         />
//         <br />

//         {/* Custom Base URL Input */}
//         <input
//           type="text"
//           placeholder="Custom Base URL (optional, e.g. https://mydomain.com)"
//           value={customBase}
//           onChange={(e) => setCustomBase(e.target.value)}
//           style={{
//             padding: "0.5rem",
//             width: "300px",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//           }}
//         />
//         <br />

//         <button
//           type="submit"
//           style={{
//             marginTop: "1rem",
//             padding: "0.5rem 1rem",
//             border: "none",
//             backgroundColor: "#0070f3",
//             color: "white",
//             borderRadius: "6px",
//             cursor: "pointer",
//           }}
//         >
//           Generate
//         </button>
//       </form>

//       {slug && finalBaseUrl && (
//         <div style={{ marginTop: "1rem" }}>
//           <p>🎉 Your short link :</p>
//           <a
//             href={`${finalBaseUrl}/${slug}`}
//             target="_blank"
//             rel="noopener noreferrer"
//             style={{ color: "blue", textDecoration: "underline" }}
//           >
//             {`${finalBaseUrl}/${slug}`}
//           </a>
//         </div>
//       )}
//     </main>
//   );
// }











// "use client";

// import { useState } from "react";
// import { db } from "../lib/firebase";
// import { collection, doc, setDoc } from "firebase/firestore";
// import { generateSlug } from "../utility/slug";

// export default function HomePage() {
//   const [url, setUrl] = useState("");
//   const [slug, setSlug] = useState("");
//   const [customBase, setCustomBase] = useState(""); // ✅ new state for base URL

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     // ✅ Generate random slug
//     const newSlug = generateSlug();
//     console.log("Generated Slug:", newSlug);

//     // ✅ Save slug + URL in Firestore
//     await setDoc(doc(collection(db, "urls"), newSlug), {
//       slug: newSlug,
//       url: url,
//       createdAt: new Date(),
//     });

//     // ✅ Show generated slug
//     setSlug(newSlug);
//   };

//   // ✅ Agar customBase diya hai to use karo, warna window.location.origin
//   const finalBaseUrl =
//     customBase.trim() !== "" ? customBase.trim() : window.location.origin;

//   return (
//     <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
//       <h1>YouTube Redirector 🔗</h1>

//       <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
//         {/* YouTube URL Input */}
//         <input
//           type="text"
//           placeholder="Paste YouTube URL..."
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//           style={{
//             padding: "0.5rem",
//             width: "300px",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//             marginBottom: "10px",
//           }}
//         />
//         <br />

//         {/* Custom Base URL Input */}
//         <input
//           type="text"
//           placeholder="Custom Base URL (optional, e.g. https://mydomain.com)"
//           value={customBase}
//           onChange={(e) => setCustomBase(e.target.value)}
//           style={{
//             padding: "0.5rem",
//             width: "300px",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//           }}
//         />
//         <br />

//         <button
//           type="submit"
//           style={{
//             marginTop: "1rem",
//             padding: "0.5rem 1rem",
//             border: "none",
//             backgroundColor: "#0070f3",
//             color: "white",
//             borderRadius: "6px",
//             cursor: "pointer",
//           }}
//         >
//           Generate
//         </button>
//       </form>

//       {slug && (
//         <div style={{ marginTop: "1rem" }}>
//           <p>🎉 Your short link :</p>
//           <a
//             href={`/${slug}`}
//             target="_blank"
//             rel="noopener noreferrer"
//             style={{ color: "blue", textDecoration: "underline" }}
//           >
//             {`${finalBaseUrl}/${slug}`}
//           </a>
//         </div>
//       )}
//     </main>
//   );
// }
























// ========================

// "use client";

// import { useState } from "react";
// import { db } from "../lib/firebase";
// import { collection, doc, setDoc } from "firebase/firestore";
// import { generateSlug } from "../utility/slug"

// export default function HomePage() {
//   const [url, setUrl] = useState("");
//   const [slug, setSlug] = useState("");

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     // ✅ Generate random slug
//     const newSlug = generateSlug();
//     console.log("Generated Slug:", newSlug);
//     // ✅ Save slug + URL in Firestore
//     await setDoc(doc(collection(db, "urls"), newSlug), {
//       slug: newSlug,
//       url: url,
//       createdAt: new Date(),
//     });

//     // ✅ Show generated slug
//     setSlug(newSlug);
//   };

//   return (
//     <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
//       <h1>YouTube Redirector 🔗</h1>
//       <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
//         <input
//           type="text"
//           placeholder="Paste YouTube URL..."
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//           style={{
//             padding: "0.5rem",
//             width: "300px",
//             border: "1px solid #ccc",

//             borderRadius: "6px",
//           }}
//         />
//         <button
//           type="submit"
//           style={{
//             marginLeft: "1rem",
//             padding: "0.5rem 1rem",
//             border: "none",
//             backgroundColor: "#0070f3",
//             color: "white",
//             borderRadius: "6px",
//             cursor: "pointer",
//           }}
//         >
//           Generate
//         </button>
//       </form>

//       {slug && (
//         <div style={{ marginTop: "1rem" }}>
//           <p>🎉 Your short link :</p>
//           <a
//             href={`/${slug}`}
//             target="_blank"
//             rel="noopener noreferrer"
//             style={{ color: "blue", textDecoration: "underline" }}
//           >
//             {`${window.location.origin}/${slug}`}
//           </a>
//         </div>
//       )}
//     </main>
//   );
// }



// ================================



















// "use client";
// import { useEffect } from "react";
// import { db } from "../lib/firebase";
// import { collection, addDoc, getDocs } from "firebase/firestore";

// export default function Home() {
//   useEffect(() => {
//     const testFirestore = async () => {
//       // 🔹 Add dummy data
//       await addDoc(collection(db, "test"), { hello: "world" });

//       // 🔹 Read all data
//       const snapshot = await getDocs(collection(db, "test"));
//       snapshot.forEach(doc => console.log(doc.id, doc.data()));
//     };

//     testFirestore();
//   }, []);

//   return (
//     <div>
//       <h1>Firebase Connected ✅</h1>
//     </div>
//   );
// }

// import { db } from "@/app/lib/firebase";
// import { doc, getDoc } from "firebase/firestore";
// import { redirect } from "next/navigation";
import { db } from "../../lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { redirect } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>; // ✅ params async hote hain App Router me
}

export default async function RedirectPage({ params }: Props) {
  const { slug } = await params; // ✅ await karo

  const docRef = doc(db, "urls", slug);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const data = docSnap.data();
    redirect(data.url); // ✅ direct redirect karega YouTube pe
  } else {
    return <h1>404 | Link not found 🚫</h1>;
  }
}

















// import { db } from "../../lib/firebase";
// import { doc, getDoc } from "firebase/firestore";
// import { redirect } from "next/navigation";

// interface Props {
//   params: { slug: string };
// }

// // ✅ Server Component: Slug check + Redirect
// export default async function RedirectPage({ params }: Props) {
//   const { slug } = params;

//   const docRef = doc(db, "urls", slug);
//   const docSnap = await getDoc(docRef);

//   if (docSnap.exists()) {
//     // Redirect to original URL
//     redirect(docSnap.data().url);
//   } else {
//     return <h1>❌ Invalid link or not found</h1>;
//   }
// }

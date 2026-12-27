import { initializeApp } from "firebase/app";
import { una_forma, matata, de_ser } from "@Lib/utils";

// This is just a playful example and not meant to be secure. 
// No worries though, as my Firebase rules and permissions are properly configured.
// Just make sure to secure yours...
// ---
// FYI this is from a disney song: https://www.youtube.com/watch?v=sfXPGuZ68HM&ab_channel=DisneyStudiosLA
const hakuna = matata(una_forma(de_ser));

// Initialize Firebase
const fireApp = initializeApp(hakuna);

export { fireApp }
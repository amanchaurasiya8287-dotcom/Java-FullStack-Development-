import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faHeart} from "@fortawesome/free-solid-svg-icons";
//import "./foot.css";
import styles from"./foot.module.css"; 
import styled from "styled-components";
import StoreButton from "../StoreButton";

const H1=styled.h1`
  color:brown;
  text-align:center;
`;
export default function Footer(){
      const isActive=Math.random()>0.5;
return(
   <>
   <H1> Demo of styled component from footer</H1>
   <StoreButton $primary>Submit</StoreButton>
   {/* <h1 className={`${styles["my-heading"]} ${isActive?styles["primary-color"]:styles["secondary-color"]}`}>Demo of Global CSS scope from Home</h1> */}
   {/* <h1 className="footer-h1">Demo of Global CSS Scope from footer </h1> */}
   {/* <h1 style={
      {
        textAlign: "center",
        color:isActive?"rgb(220, 35, 127)":" rgb(92, 92, 227)",
           }}>Demo of Global CSS Scope from footer </h1> */}
   {/* <h1 className="footer-h1">Demo of Global CSS Scope from footer </h1> */}
    <footer className={styles.footer}>
        Built with {" "}
        <FontAwesomeIcon icon={faHeart} className={styles["footer-icon"]}
        aria-hidden="true"/>{"  "}
         by {"  "}
         <a href="/" target="-blank" rel="noreferrer">
         AmanDev
         </a>
    </footer>
   </>
   

);
}
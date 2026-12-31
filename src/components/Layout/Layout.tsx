import styles from "../../styles/Layout.module.css";
import ChristmasWishPopup from "../ChristmasWishPopup";
import NewYearPopup from "../NewYearPopup";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={styles.main}>
      <div className={styles.content}>
        {children}
        <ChristmasWishPopup />
        <NewYearPopup />
      </div>
    </div>
  );
};

export default Layout;

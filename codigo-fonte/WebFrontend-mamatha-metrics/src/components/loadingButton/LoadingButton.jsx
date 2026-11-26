import React from "react";
import styles from "../loadingButton/LoadingButton.module.css"

const LoadingButton = ({ isLoading, children, ...props }) => {
    return (
        <button
            {...props}
            className={`${styles.button} ${props.className}`}
            disabled={isLoading || props.disabled}
        >
            {isLoading ? (
                <div className={styles.spinner}></div>
            ) : (
                children
            )}
        </button>
    );
};

export default LoadingButton;

import { useState } from "react";
import styles from "./Avatar.module.css";

//definir props do avatar
interface AvatarProps {
  name: string;
  imageUrl?: string | null;
  size?: number;
  variant?: "user" | "workspace";
}

export default function Avatar({
  name,
  imageUrl,
  size = 40,
  variant = "user",
}: AvatarProps) {
    const [failedUrl, setFailedUrl] = useState<string | null>(null)

    //vai buscar primeira letra do nome
    const initial = name.trim().charAt(0).toUpperCase() || "?"

    //verifica se existe img valida
    const showImage = Boolean(imageUrl && imageUrl !== failedUrl)

    return(
        <span
        className={`${styles.avatar} ${styles[variant]}`}
        style={{
            width: size,
            height: size,
            fontSize: size * 0.4
        }}
        role = "img"
        aria-label={name || "Avatar"}
        >
            {showImage && imageUrl ? (
                <img src={imageUrl}
                alt = ""
                onError={() => setFailedUrl(imageUrl)}/>
            ): (
                initial
            )}
        </span>
    )
}

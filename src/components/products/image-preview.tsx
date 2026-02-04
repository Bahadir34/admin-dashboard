"use client";

import React, { FC, useEffect, useState } from "react";
import Field from "./field";
import Image from "next/image";

interface Props {
  imageInputId: string;
}

const ImagePreview: FC<Props> = ({ imageInputId }) => {
  const [image, setImage] = useState<string>("");
  const [isValid, setIsValid] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const imageElement = document.getElementById(
      imageInputId
    ) as HTMLInputElement;

    const handleChange = () => {
      setImage(imageElement.value);

      if (image) {
        // url gecerli bir resim url si mi?
        const testImg = new globalThis.Image();

        // resmin gecerli bir resim olup olmadigini kontrol et
        testImg.onload = () => {
          setIsValid(true);
          setIsLoading(false);
        };

        testImg.onerror = () => {
          setIsValid(false);
          setIsLoading(false);
        };

        // test resminin kaynagini ayarla
        testImg.src = image;
      } else {
        setIsLoading(false);
        setIsValid(false);
      }
    };

    if (imageElement) {
      imageElement.addEventListener("input", handleChange);
      handleChange();
    }

    return () => {
      if (imageElement) imageElement.removeEventListener("input", handleChange);
    };
  }, [image]);

  console.log(image);

  return (
    <Field htmlFor={imageInputId} label="Resim Önizleme">
      <div className="relative h-48 w-full bg-gray-100 rounded-md overflow-hidden ">
        {isLoading ? (
          <div className="grid place-items-center size-full text-gray-400">
            Resim Yükleniyor...
          </div>
        ) : isValid && image ? (
          <Image
            src={image}
            alt="preview"
            fill
            unoptimized
            className="object-contain"
          />
        ) : (
          <span className="grid place-items-center size-full text-gray-400">
            {image ? "Geçersiz URL" : "Resim Yok"}
          </span>
        )}
      </div>
    </Field>
  );
};

export default ImagePreview;

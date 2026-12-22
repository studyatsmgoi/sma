import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const ogSize = {
  width: 1200,
  height: 630,
}

type SocialImageOptions = {
  title: string
  description: string
  eyebrow?: string
  photo?: string
}

export async function createSocialImage({
  title,
  description,
  eyebrow = "Sankat Mochan Academy",
  photo = "og/campus.jpg",
}: SocialImageOptions) {
  let photoSrc: string | undefined

  try {
    const image = await readFile(join(process.cwd(), "public", photo))
    photoSrc = `data:image/jpeg;base64,${image.toString("base64")}`
  } catch {
    photoSrc = undefined
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          backgroundColor: "#faf8f4",
          color: "#171717",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 12,
            backgroundColor: "#f59e0b",
            display: "flex",
          }}
        />

        <div
          style={{
            width: "58%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "72px 20px 72px 72px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              backgroundColor: "#fef3c7",
              color: "#92400e",
              borderRadius: 999,
              padding: "10px 22px",
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            {eyebrow}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: title.length > 44 ? 56 : 68,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -1.5,
            }}
          >
            {title}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 27,
              lineHeight: 1.35,
              color: "#525252",
            }}
          >
            {description}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 46,
              fontSize: 22,
              fontWeight: 600,
              color: "#92400e",
            }}
          >
            sankatmochanacademy.com
          </div>
        </div>

        <div
          style={{
            width: "42%",
            height: "100%",
            display: "flex",
            backgroundColor: "#e7e5e4",
          }}
        >
          {photoSrc ? (
            <img
              src={photoSrc}
              alt=""
              width={504}
              height={630}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "flex",
              }}
            />
          ) : null}
        </div>
      </div>
    ),
    ogSize
  )
}

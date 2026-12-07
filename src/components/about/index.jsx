import React from "react";
import ItemLayout from "./ItemLayout";
import Link from "next/link";

const AboutDetails = () => {
  return (
    <section className="py-1 w-full">
      <div className="grid grid-cols-12 gap-4 xs:gap-6  md:gap-8 w-full">
        <ItemLayout className={" col-span-full  flex-col items-start"}>
          <h2 className="  text-xl md:text-2xl text-left w-full capitalize text-accent">
            About
          </h2>
          <p className="font-light  text-xl sm:text-4xl md:text-xl ">
            I am a Software Engineer with a Bachelor of Engineering in Electronics and Telecommunication from the University of Rwanda College of Science and Technology.

            I build web applications from the backend to frontend. On the backend, I work with TypeScript, Golang, Node.js and NestJS. On the frontend, I use React, Next.js, Nuxt.js and JavaScript. I also set up CI/CD pipelines so apps can be tested and deployed smoothly.
          </p>
        </ItemLayout>

        {/* <ItemLayout
          className={" col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            25+ <sub className="font-semibold text-base">clients</sub>
          </p>
        </ItemLayout> */}

        {/* <ItemLayout
          className={"col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            4+{" "}
            <sub className="font-semibold text-base">years of experience</sub>
          </p>
        </ItemLayout> */}

        <ItemLayout className={"col-span-full"}>
          <img
            className="w-full h-auto"
            src={`https://skillicons.dev/icons?i=go,js,ts,html,css,react,redux,vue,nuxtjs,nextjs,sass,tailwind,threejs,nodejs,express,nestjs,graphql,postgres,mysql,mongodb,redis,firebase,supabase,prisma,git,github,npm,yarn,pnpm,bun,vite,webpack,jest,vitest,postman,vscode,docker,linux,cloudflare,vercel,netlify,ipfs,githubactions,nginx,bash`}
            alt="SaddockAime"
            loading="lazy"
          />
        </ItemLayout>

        {/* <ItemLayout
          className={"col-span-full sm:col-span-6 md:col-span-4 !p-0"}
        >
          <img
            className="w-full h-auto"
            src={`${process.env.NEXT_PUBLIC_GITHUB_STATS_URL}/api/top-langs?username=saddockAime&theme=transparent&hide_border=true&title_color=ffb703&text_color=FFFFFF&icon_color=FEFE5B&text_bold=false`}
            alt="SaddockAime"
            loading="lazy"
          />
        </ItemLayout> */}

        {/* <ItemLayout className={"col-span-full md:col-span-8 !p-0"}>
          <img
            className="w-full h-auto"
            src={`${process.env.NEXT_PUBLIC_GITHUB_STATS_URL}/api?username=saddockAime&theme=transparent&hide_border=true&title_color=ffb703&text_color=FFFFFF&icon_color=FEFE5B&text_bold=false`}
            alt="SaddockAime"
            loading="lazy"
          />
        </ItemLayout> */}

        {/* <ItemLayout className={"col-span-full md:col-span-6 !p-0"}>
          <img
            className="w-full h-auto"
            src={`${process.env.NEXT_PUBLIC_GITHUB_STREAK_STATS_URL}?user=&theme=dark&hide_border=true&type=svg&background=EB545400&ring=FEFE5B&currStreakLabel=ffb703`}
            alt="SaddockAime"
            loading="lazy"
          />
        </ItemLayout> */}

        {/* <ItemLayout className={"col-span-full md:col-span-6 !p-0"}>
          <Link
            href="https://github.com/SaddockAime/My-Brand-Saddock"
            target="_blank"
            className="w-full"
          >
            <img
              className="w-full h-auto"
              src={`${process.env.NEXT_PUBLIC_GITHUB_STATS_URL}/api/pin/?username=saddockAime&repo=My-Brand-Saddock&theme=transparent&hide_border=true&title_color=ffb703&text_color=FFFFFF&icon_color=ffb703&text_bold=false&description_lines_count=2`}
              alt="SaddockAime"
              loading="lazy"
            />
          </Link>
        </ItemLayout> */}
      </div>
    </section>
  );
};

export default AboutDetails;
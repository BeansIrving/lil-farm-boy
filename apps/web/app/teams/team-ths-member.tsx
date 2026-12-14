import React from 'react'
import Image from 'next/image'
import TwitterIcon from 'public/assets/team/team-member/twitter-icon.svg'
import Link from 'next/link'

const Team_Members = [
  {
    id: 1,
    name: '0xTheo',
    imgUrl: '/assets/team/team-member/0xTh3o.webp',
    title: 'Co-founder & CEO',
    twitter_label: '/ HowdyTh3o',
    link: 'https://twitter.com/HowdyTh3o',
  },
  {
    id: 2,
    name: 'CarnagexD',
    imgUrl: '/assets/team/team-member/lorence.webp',
    title: 'Product Manager',
    twitter_label: '/ lorence_cahiwat',
    link: 'https://twitter.com/lorence_cahiwat',
  },
  {
    id: 3,
    name: 'hvstle',
    imgUrl: '/assets/team/team-member/harvey.webp',
    title: 'Blockchain Developer',
    twitter_label: '/ dev_hvstle',
    link: 'https://twitter.com/dev_hvstle',
  },
  {
    id: 4,
    name: 'BinZ',
    imgUrl: '/assets/team/team-member/binz.webp',
    title: 'Frontend Developer',
    twitter_label: '/ BeansIrving',
    link: 'https://twitter.com/BeansIrving',
  },
  {
    id: 5,
    name: 'Paul',
    imgUrl: '/assets/team/team-member/paul.webp',
    title: 'Frontend Developer',
    twitter_label: '/ JohnPaul0523',
    link: 'https://twitter.com/JohnPaul0523',
  },
  {
    id: 6,
    name: 'ofuv',
    imgUrl: '/assets/team/team-member/ofuv.webp',
    title: 'UI/UX Designer',
    twitter_label: '/ anjofuv',
    link: 'https://twitter.com/anjofuv',
  },
  {
    id: 7,
    name: 'RJ',
    imgUrl: '/assets/team/team-member/ysraelism.webp',
    title: 'Copywriter',
    twitter_label: '/ rjcrypto15',
    link: 'https://twitter.com/rjcrypto15',
  },
  {
    id: 8,
    name: 'Dellyace',
    imgUrl: '/assets/team/team-member/dellyace.webp',
    title: 'Discord Manager',
    twitter_label: '/ supReneeadjdr',
    link: 'https://twitter.com/supReneeadjdr',
  },
]

const TeamTHSMemberPage = () => {
  return (
    <>
      <div
        className="relative h-auto xl:h-[100vh] 
                flex flex-col items-center justify-center
                bg-[#e3ebea)] w-screen gap-5
                px-5 lg:px-[5rem] 2xl:px-[10rem] py-[5rem]"
        id="Team-THS-Section"
      >
        <div
          className="flex w-full h-full max-w-[70rem] 
                        flex-col justify-center items-center text-[#223843]
                        gap-5"
        >
          <h6 className="font-[RedHatDisplay-Bold] text-center text-4xl mb-5">
            Team Members
          </h6>

          <div className="flex flex-wrap justify-center gap-10">
            {Team_Members.map(item => {
              return (
                <div
                  key={item.id}
                  className="flex flex-col  justify-center items-center"
                >
                  <Image
                    src={item.imgUrl}
                    alt="Member"
                    width={200}
                    height={200}
                    className="rounded-3xl mb-2"
                  />
                  <h6 className="font-[RedHatDisplay-Bold] text-2xl">
                    {item.name}
                  </h6>
                  <p className="font-[RedHatDisplay-Regular] text-md mb-1">
                    {item.title}
                  </p>
                  <Link href={item.link} target="_blank">
                    <p className="font-[RedHatDisplay-Regular] text-md">
                      <TwitterIcon className="inline-block w-6 mx-1" />

                      {item.twitter_label}
                    </p>
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}

export default TeamTHSMemberPage

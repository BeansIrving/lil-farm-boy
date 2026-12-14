import React from 'react'
import Image from 'next/image'
import TwitterIcon from 'public/assets/team/team-member/twitter-icon.svg'
import Link from 'next/link'

const Team_Members = [
  {
    id: 1,
    name: 'Gem',
    imgUrl: '/assets/team/team-level-art-member/Gem.webp',
    title: 'CEO',
    twitter_label: '/ GemFormeloza',
    link: 'https://twitter.com/GemFormeloza',
  },
  {
    id: 2,
    name: 'B7',
    imgUrl: '/assets/team/team-level-art-member/B7.webp',
    title: 'Animator/Artist',
    twitter_label: '/ LindBLawliet',
    link: 'https://twitter.com/LindBLawliet',
  },
  {
    id: 3,
    name: 'Klir',
    imgUrl: '/assets/team/team-level-art-member/Klir.webp',
    title: 'Artist',
    twitter_label: '/ fura_fura18',
    link: 'https://twitter.com/fura_fura18',
  },
  {
    id: 4,
    name: 'Ashe',
    imgUrl: '/assets/team/team-level-art-member/Ashe.webp',
    title: 'Artist',
    twitter_label: '/ ashyartsu',
    link: 'https://twitter.com/ashyartsu',
  },
  {
    id: 5,
    name: 'Kent',
    imgUrl: '/assets/team/team-level-art-member/Kent.webp',
    title: 'Artist',
    twitter_label: '/ kaent_kxl',
    link: 'https://twitter.com/kaent_kxl',
  },
  {
    id: 6,
    name: 'xiao',
    imgUrl: '/assets/team/team-level-art-member/Xiao.webp',
    title: 'Social Media Artist',
    twitter_label: '/ xiaocreates',
    link: 'https://twitter.com/xiaocreates',
  },
  {
    id: 7,
    name: 'Ryan',
    imgUrl: '/assets/team/team-level-art-member/Ryan.webp',
    title: 'Lore Artist',
    twitter_label: '/ knightsage_art',
    link: 'https://twitter.com/knightsage_art',
  },
]

const LevelArtMemberPage = () => {
  return (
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
  )
}

export default LevelArtMemberPage

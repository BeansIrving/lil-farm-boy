'use client'

import LevelArtPage from './level-art'
import LevelArtMemberPage from './level-art-member'
import TeamTHSMemberPage from './team-ths-member'
import THSPage from './ths-section'
import ZoocietyPage from './zoociety'

const Teams = () => {
  return (
    <>
      <div
        id="team"
        className="flex flex-col items-center justify-center bg=[#e3ebea]"
      >
        <THSPage />
        <TeamTHSMemberPage />
        <LevelArtPage />
        <LevelArtMemberPage />
        <ZoocietyPage />
      </div>
    </>
  )
}

export default Teams

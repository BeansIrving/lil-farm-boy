'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  Button,
  Input,
  Textarea,
  Card,
  ConnectWallet,
  Loading,
} from 'ui/components'
import { LinkButton } from 'ui/components/Button'
import { useAccount } from 'wagmi'

enum STEPS {
  ZERO,
  ONE,
  TWO,
  THREE,
  FOUR,
  FIVE,
  SIX,
  FINISH,
}

enum STATUS {
  PENDING = 'PENDING',
  DENIED = 'DENIED',
  APPROVED = 'APPROVED',
}

const App = () => {
  const [currentStep, setCurrentStep] = useState<number>(STEPS.ZERO)
  const [twitterHandle, setTwitterHandle] = useState<string>('')
  const [discordUsername, setDiscordUsername] = useState<string>('')
  const [knowLFB, setKnowLFB] = useState<string>('')
  const [community, setCommunity] = useState<string>('')
  const [artOrTech, setArtOrTech] = useState<string>('')
  const [nft, setNft] = useState<string>('')
  const [cotlin, setCotlin] = useState<string>('')
  const [status, setStatus] = useState<STATUS>(STATUS.PENDING)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [shareTweetLink, setShareTweetLink] = useState<string>('')
  const [error, setError] = useState<string>('')

  const { address, isConnected } = useAccount()

  const handleSubmit = async () => {
    if (currentStep === STEPS.SIX) {
      if (cotlin === '') {
        setError('All the fields are required')
      } else {
        setIsLoading(true)
        await submitLilPass()
        await goToFinish(status)
      }
    } else {
      // Proceed to next step
      if (
        (currentStep === STEPS.ONE && twitterHandle === '') ||
        discordUsername === '' ||
        (currentStep === STEPS.TWO && knowLFB === '') ||
        (currentStep === STEPS.THREE && community === '') ||
        (currentStep === STEPS.FOUR && artOrTech === '') ||
        (currentStep === STEPS.FIVE && nft === '') ||
        (currentStep === STEPS.SIX && cotlin === '')
      ) {
        setError('All the fields are required')
      } else {
        setError('')
        setCurrentStep(currentStep + 1)
      }
    }

    setIsLoading(false)
  }

  const handlePrev = () => {
    setError('')
    setCurrentStep(currentStep - 1)
  }

  useEffect(() => {
    setError('')
  }, [
    twitterHandle,
    discordUsername,
    knowLFB,
    community,
    artOrTech,
    nft,
    cotlin,
  ])

  const goToFinish = (pStatus: STATUS) => {
    setCurrentStep(STEPS.FINISH)
    let tweet =
      'https://twitter.com/intent/tweet?text=Just%20applied%20for%20OG%20Lil%20Pass%20%28Free%20mint%29%20at%20%40LilFarmBoyNFT!%20Join%20here%3A%20pass.lilfarmboy.xyz&hashtags=LFB,ArtMeetsTech,LilFarmBoyOGFreeMint&url=https%3A%2F%2Fpic.twitter.com%2FyldMU1OgZq'

    switch (pStatus) {
      case STATUS.DENIED:
        tweet =
          'https://twitter.com/intent/tweet?text=Oh%20no,%20I%20didn%27t%20get%20in%20at%20the%20Lil%20Pass%20this%20time.%20Better%20luck%20at%20the%20activities!%20Join%20here%3A%20pass.lilfarmboy.xyz&hashtags=ArtMeetsTech,LilFarmBoyOGFreeMint&url=https%3A%2F%2Fpic.twitter.com%2FyldMU1OgZq'
        break
      case STATUS.APPROVED:
        tweet =
          'https://twitter.com/intent/tweet?text=Approved!%20Another%20free%20mint!%20Got%20my%20OG%20Lil%20Pass%20at%20@LilFarmBoyNFT&hashtags=LFB,LilFarmBoyOGFreeMint,ArtMeetsTech&url=https%3A%2F%2Fpic.twitter.com%2FfPj8wFFYri'
        break
      case STATUS.PENDING:
      default:
        tweet =
          'https://twitter.com/intent/tweet?text=Just%20applied%20for%20OG%20Lil%20Pass%20%28Free%20mint%29%20at%20%40LilFarmBoyNFT!%20Join%20here%3A%20pass.lilfarmboy.xyz&hashtags=ArtMeetsTech,LilFarmBoyOGFreeMint&url=https%3A%2F%2Fpic.twitter.com%2FyldMU1OgZq'
        break
    }

    setShareTweetLink(tweet)
  }

  const submitLilPass = async () => {
    try {
      let response = await fetch('/api/lilpass', {
        method: 'POST',
        body: JSON.stringify({
          account: address,
          twitterHandle,
          discordUsername,
          knowLFB,
          community,
          artOrTech,
          nft,
          cotlin,
          status: STATUS.PENDING,
        }),
        headers: {
          Accept: 'application/json, text/plain, */*',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_TOKEN}`,
        },
      })
      response = await response.json()

      return response
    } catch (err) {
      setError('Failed to register. Please try again.')
      console.error(err)
    }
  }

  useEffect(() => {
    if (isConnected) {
      ;(async () => {
        try {
          setIsLoading(true)
          const response = await fetch(`/api/lilpass?account=${address}`)
          const { lilpass, error } = (await response?.json()) ?? {}

          setError(error)

          if (lilpass && 'account' in lilpass && lilpass?.account === address) {
            setStatus(lilpass?.status)
            await goToFinish(lilpass?.status)
          } else if (!error) {
            setCurrentStep(STEPS.ONE)
          }
        } catch (err) {
          setError('Failed to fetch data. Please refresh.')
          console.error(err)
        }

        setIsLoading(false)
      })()
    }
  }, [isConnected])

  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-0 py-4 overflow-hidden">
      <Card
        variant="transparent"
        className="z-50 bg-[url('/assets/White.png')] max-w-[34em] bg-cover bg-no-repeat border-b-4 border-b-solid border-b-lil-forest"
      >
        {/* STEP 0 */}
        {!isConnected || currentStep === STEPS.ZERO ? (
          <div className="flex flex-col items-center justify-center w-full h-full py-8">
            <h1 className="text-2xl leading-[3rem] font-roundo-medium 2xl:leading-[4rem] text-center 2xl:text-3xl">
              Join the Lil Farm Boy 👨‍🌾 on his adventure full of art 🎨 and tech
              🤖!
            </h1>
          </div>
        ) : (
          <>
            {/* FINISH */}
            {currentStep === STEPS.ONE && (
              <div className='flex flex-col items-center justify-center gap-8 text-center'>
                <span className='text-2xl'>Submissions are now closed!</span>
                <span className='text-2xl'>You can still join our discord activities to get an OG Lil Pass!</span>
                <LinkButton href="https://discord.gg/lilfarmboynft">Go to Discord</LinkButton>
                </div>
            )}

            {/* STEP 1 */}
            {/* {currentStep === STEPS.ONE && (
              <>
                <Input
                  id="twitter"
                  placeholder="Twitter Handle"
                  value={twitterHandle}
                  onChange={value => setTwitterHandle(value)}
                  autoFocus
                />
                <Input
                  id="discord"
                  placeholder="Discord Username"
                  value={discordUsername}
                  onChange={value => setDiscordUsername(value)}
                />
              </>
            )} */}

            {/* STEP 2 */}
            {/* {currentStep === STEPS.TWO && (
              <Textarea
                id="knowLFB"
                placeholder="What excites you the most about Lil Farm Boy?"
                value={knowLFB}
                onChange={value => setKnowLFB(value)}
                height="150px"
              />
            )} */}

            {/* STEP 3 */}
            {/* {currentStep === STEPS.THREE && (
              <Textarea
                id="community"
                placeholder="What are you looking for in an NFT community?"
                value={community}
                onChange={value => setCommunity(value)}
                height="150px"
              />
            )} */}

            {/* STEP 4 */}
            {/* {currentStep === STEPS.FOUR && (
              <Textarea
                id="artOrTech"
                placeholder="In web3, are you more into art or tech? Why?"
                value={artOrTech}
                onChange={value => setArtOrTech(value)}
                height="150px"
              />
            )} */}

            {/* STEP 5 */}
            {/* {currentStep === STEPS.FIVE && (
              <Textarea
                id="NFT"
                placeholder="How do you use NFTs and why do you buy one?"
                value={nft}
                onChange={value => setNft(value)}
                height="150px"
              />
            )} */}

            {/* STEP 6 */}
            {/* {currentStep === STEPS.SIX && (
              <Textarea
                id="cotlin"
                placeholder="Who is Cotlin?"
                value={cotlin}
                onChange={value => setCotlin(value)}
                height="150px"
              />
            )} */}

            {/* STEP FINISH */}
            {currentStep === STEPS.FINISH && (
              <div className="flex flex-col items-center justify-center w-full h-full py-4 font-roundo-medium">
                <p className="my-2 text-2xl text-center 2xl:text-3xl">
                  You are registered!
                </p>
                <p className="my-2 text-center text-md 2xl:text-lg">
                  Cotlin will notify you on Twitter
                </p>
                <p className="px-6 py-2 my-2 mb-8 text-md text-lil-mint bg-lil-green rounded-xl">
                  Application <u>{status}</u>
                </p>

                <LinkButton
                  target="_blank"
                  variant="orange"
                  className="text-sm"
                  href={shareTweetLink}
                >
                  <svg
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="#1C9CEA"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>{' '}
                  Share on Twitter
                </LinkButton>
              </div>
            )}
          </>
        )}

        {isLoading && <Loading />}
      </Card>

      <div className="z-50 flex flex-col max-w-[34em] items-center justify-center w-full gap-4 px-10 mt-8">
        <ConnectWallet />

        {/* <div className="flex flex-row items-center justify-center w-full gap-4 ">
          {currentStep !== STEPS.ZERO &&
            currentStep !== STEPS.ONE &&
            currentStep !== STEPS.FINISH &&
            isConnected && (
              <Button variant="green" onClick={handlePrev}>
                Back
              </Button>
            )}

          {currentStep !== STEPS.ZERO &&
            currentStep !== STEPS.FINISH &&
            isConnected && (
              <Button
                variant="orange"
                onClick={handleSubmit}
                disabled={!!error}
              >
                {currentStep !== STEPS.SIX ? 'Next' : 'Submit'}
              </Button>
            )}
        </div> */}

        {error && (
          <div className="px-6 py-2 bg-lil-mint rounded-xl">
            <span className="text-red-700">{error}</span>
          </div>
        )}
      </div>

      <div className="fixed top-0 left-0 right-0 z-20 w-auto min-h-screen bg-opacity-50 2xl:min-w-full bg-lil-forest"></div>
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 right-0 z-10 min-h-screen ml-[-50vw] xl:ml-0 2xl:w-full min-w-screen max-w-none"
      >
        <source src="/assets/bg.mp4" type="video/mp4" />
      </video>
    </main>
  )
}

export default App

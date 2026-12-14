'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Button } from 'ui/components'
import { useAccount, useSigner, useProvider } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import LilPassXSVG from 'public/assets/Lil_Pass_X_animated.svg'
import LilPassYSVG from 'public/assets/Lil_Pass_Y_animated.svg'
import LoaderSVG from 'public/assets/loader.svg'
import ArrowRightSVG from 'public/assets/arrow-right.svg'
import ArrowLeftSVG from 'public/assets/arrow-left.svg'
import CheckSVG from 'public/assets/check.svg'
import TwitterSVG from 'public/assets/twitter.svg'
import DiscordSVG from 'public/assets/discord.svg'
import WebSVG from 'public/assets/web.svg'
import Image from 'next/image'
import Link from 'next/link'
import useMint, {
  defaultPhases,
  MetadataProps,
  getOgFarmerMintCount,
} from 'hooks/useMint'
import { Phases } from 'utils/whitelist/lilFarmBoy'
import { isDesktop, isMobile } from 'react-device-detect'
import { LinkButton } from 'ui/components/Button'

enum Tabs {
  MINT,
  WALLET,
}

const App = () => {
  const { address, isConnected } = useAccount()
  const { data: dataSigner } = useSigner()
  const provider = useProvider()

  const signerOrProvider = useMemo(
    () => dataSigner ?? provider,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isConnected, address, dataSigner],
  )

  const [currTab, setCurrTab] = useState(Tabs.WALLET)
  const [walletAddress, setWalletAddress] = useState('')
  const [count, setCount] = useState(1)
  const videoRef = useRef<any>(null)
  const [shouldReveal, setShouldReveal] = useState(false)
  const [hasMinted, setHasMinted] = useState(false)
  const [canMintOnPhases, setCanMintOnPhases] = useState(defaultPhases)
  const [walletChecked, setWalletChecked] = useState(false)
  const [metadata, setMetadata] = useState<MetadataProps[]>([])
  const [imageLilPass, setImageLilPass] = useState<React.ReactNode>()

  const {
    checkWallet,
    currMintPhase,
    mintPhaseData,
    lfbData,
    isLoading,
    isSuccess,
    isPromo,
    userMintCount,
    errorMessage,
    userData,
    mintOG,
    mintTeam,
    mintPublic,
    mintWhitelist,
    getTokenIdImages,
  } = useMint(address ?? '', signerOrProvider)

  useEffect(() => {
    setImageLilPass(
      isDesktop ? (
        <LilPassXSVG className="absolute top-0 z-40 w-full h-full m-auto" />
      ) : (
        <LilPassYSVG className="absolute top-0 z-40 w-full h-full m-auto" />
      ),
    )
  }, [isDesktop])

  const handleCheckWallet = async () => {
    setWalletChecked(true)
    const phases = await checkWallet(String(walletAddress))
    setCanMintOnPhases(phases)
  }

  const handleMint = async () => {
    let mintStatus = false
    let metadata = []
    switch (currMintPhase) {
      case Phases.TEAM:
        mintStatus = await mintTeam(count)
        if (mintStatus) metadata = await getTokenIdImages(count)
        break
      case Phases.OG_FARMER:
        mintStatus = await mintOG()
        if (mintStatus) metadata = await getTokenIdImages(getOgFarmerMintCount(address ?? ''))
        break
      case Phases.OG_LIL_PASS:
        mintStatus = await mintOG()
        if (mintStatus) metadata = await getTokenIdImages(3)
        break
      case Phases.WHITELIST:
        mintStatus = await mintWhitelist(count)
        if (mintStatus) metadata = await getTokenIdImages(count)
        break
      case Phases.PUBLIC:
      default:
        mintStatus = await mintPublic(count)
        if (mintStatus) metadata = await getTokenIdImages(count)
        break
    }

    if (mintStatus) {
      await setMetadata(metadata)
    }

    await setHasMinted(mintStatus)
  }

  const sliderRef = useRef<any>(null)

  const slideLeft = () => {
    requestAnimationFrame(() => {
      const scrollLeft = sliderRef.current.scrollLeft
      const itemWidth = parseInt(
        getComputedStyle(sliderRef.current.children[0]).width,
      )
      sliderRef.current.scrollLeft = scrollLeft - 25 - itemWidth
    })
  }

  const slideRight = () => {
    requestAnimationFrame(() => {
      const scrollLeft = sliderRef.current.scrollLeft
      const itemWidth = parseInt(
        getComputedStyle(sliderRef.current.children[0]).width,
      )
      sliderRef.current.scrollLeft = scrollLeft + 25 + itemWidth
    })
  }

  useEffect(() => {
    address && setWalletAddress(address.toString())
  }, [address])

  useEffect(() => {
    if (hasMinted && isSuccess) {
      videoRef.current?.load()

      const interval = setInterval(() => {
        setShouldReveal(true)
      }, 6000)
      return () => clearInterval(interval)
    }
  }, [hasMinted, isSuccess])

  return (
    <main className="flex items-center justify-center w-screen min-h-screen overflow-hidden text-black font-redhat">
      {errorMessage && (
        <div className="fixed bottom-0 z-50 px-4 py-2 m-8 mx-auto text-white rounded-2xl bg-lil-red">
          {errorMessage}
        </div>
      )}
      {imageLilPass && (
        <>
          {/* Connect Wallet */}
          <div className="absolute top-0 right-0 z-50 flex items-center justify-center gap-4 m-8">
            <ConnectButton showBalance={false} chainStatus="icon" />
            <Link
              href="https://lilfarmboy.xyz"
              target="_blank"
              className="hover:brightness-125"
            >
              <WebSVG width={36} height={36} />
            </Link>
            <Link
              href="https://twitter.com/LilFarmBoyNFT"
              target="_blank"
              className="hover:brightness-125"
            >
              <TwitterSVG width={40} height={40} />
            </Link>
            <Link
              href="https://discord.gg/lilfarmboynft"
              target="_blank"
              className="hover:brightness-125"
            >
              <DiscordSVG width={40} height={40} />
            </Link>
          </div>

          {!hasMinted && (
            <div className="relative z-40 flex py-24 lg:py-20 px-4 items-center justify-center w-full h-[92vh] lg:h-[80vh]">
              {/* Lil Pass Container */}
              {imageLilPass}
              <div className="z-50 flex flex-col overflow-auto max-h-[65vh] lg:max-h-[85vh] items-center justify-center w-full px-0 lg:px-6 py-4 max-w-[60vw]">
                {/* Tabs */}
                <div className="grid grid-cols-1 gap-4 font-bold text-white lg:grid-cols-2">
                  <div className="flex items-center gap-4 text-xl lg:justify-center lg:text-2xl ">
                    <button
                      className={`${
                        currTab === Tabs.WALLET
                          ? 'bg-green-500 '
                          : 'bg-gray-500 hover:bg-yellow-400'
                      } border-solid border-2 lg:border-4 border-black rounded-full p-2 lg:p-4`}
                      onClick={() => setCurrTab(Tabs.WALLET)}
                      disabled={currTab === Tabs.WALLET}
                    ></button>{' '}
                    <span>Check Wallet</span>
                  </div>
                  <div className="flex items-center gap-4 text-xl lg:justify-center lg:text-2xl ">
                    <button
                      className={`${
                        currTab === Tabs.MINT
                          ? 'bg-green-500 '
                          : 'bg-gray-500 hover:bg-yellow-400'
                      } border-solid border-2 lg:border-4 border-black rounded-full p-2 lg:p-4`}
                      onClick={() => setCurrTab(Tabs.MINT)}
                      disabled={currTab === Tabs.MINT}
                    ></button>{' '}
                    <span>Mint NFT</span>
                  </div>
                </div>

                {/* Wallet Checker */}
                {currTab === Tabs.WALLET && (
                  <div className="flex flex-col items-center w-full h-full gap-2 py-4 my-4 text-xl lg:gap-4 lg:py-6 lg:text-2xl lg:px-20 ">
                    <input
                      className="w-full max-w-[20rem] lg:max-w-[42rem] p-4 text-xs lg:text-lg bg-white text-black rounded-xl"
                      id={'wallet'}
                      placeholder={'Wallet Address'}
                      autoFocus
                      value={walletAddress}
                      onChange={e => setWalletAddress(e.target.value)}
                    />
                    <Button
                      variant="orange"
                      className="max-w-[12rem] text-xs lg:text-xl rounded-xl"
                      onClick={handleCheckWallet}
                    >
                      Check Wallet
                    </Button>
                    <span className="px-2 my-2 text-sm italic font-bold">
                      Flex it! Take a screenshot and tag us on Twitter! 👀🚀
                    </span>
                    <div className="my-2 text-sm lg:text-xl ">
                      <div className="flex flex-col items-center justify-center w-full gap-2 lg:gap-4">
                        {!walletChecked ? (
                          <></>
                        ) : !canMintOnPhases[Phases.OG_FARMER] &&
                          !canMintOnPhases[Phases.OG_LIL_PASS] &&
                          !canMintOnPhases[Phases.WHITELIST] ? (
                          <>
                            <span>Oh no! You might miss out!</span>
                            <span>
                              Go to{' '}
                              <Link
                                href="https://discord.gg/lilfarmboynft"
                                target="_blank"
                                className="text-blue-600 underline"
                              >
                                Discord
                              </Link>{' '}
                              and engage more 😰
                            </span>
                          </>
                        ) : (
                          <>
                            <span>Mint on the following phases:</span>
                            <div className="flex flex-col gap-2 lg:flex-row lg:gap-12">
                              {' '}
                              {canMintOnPhases[Phases.OG_FARMER] && (
                                <div className="flex gap-2">
                                  <CheckSVG width={25} height={25} />
                                  <span>{Phases.OG_FARMER}</span>
                                </div>
                              )}
                              {canMintOnPhases[Phases.OG_LIL_PASS] && (
                                <div className="flex gap-2">
                                  <CheckSVG width={25} height={25} />
                                  <span>{Phases.OG_LIL_PASS}</span>
                                </div>
                              )}
                              {canMintOnPhases[Phases.WHITELIST] && (
                                <div className="flex gap-2">
                                  <CheckSVG width={25} height={25} />
                                  <span>{Phases.WHITELIST}</span>
                                </div>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Mint */}
                {currTab === Tabs.MINT && (
                  <div className="flex flex-col items-center w-full h-full gap-4 my-8 overflow-auto text-2xl lg:justify-center lg:overflow-visible">
                    <div className="grid w-full h-full grid-cols-1 gap-8 lg:grid-cols-3">
                      {/* Mint Details */}
                      <div className="flex flex-col items-center justify-center gap-8 px-8 py-4 text-center border-4 border-solid border-lil-forest bg-opacity-70 bg-lil-mint rounded-2xl">
                        {/* Phase */}
                        <div className="flex flex-col ">
                          <span className="font-bold">Current Phase</span>
                          <span>{currMintPhase}</span>
                        </div>
                        {/* Mint Price */}
                        <div className="flex flex-col ">
                          <span className="font-bold">Mint Price</span>
                          <span>
                            {mintPhaseData && mintPhaseData?.price > 0
                              ? `${mintPhaseData?.price} ETH`
                              : 'FREE'}
                          </span>
                        </div>
                        {/* Max Mint per Wallet */}
                        <div className="flex flex-col ">
                          <span className="font-bold">Max Mint</span>
                          <span>{isPromo === true ? `${mintPhaseData?.maxWallet} + 1 Free Promo` : mintPhaseData?.maxWallet}</span>
                        </div>
                      </div>

                      <div>
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full mx-auto border-4 border-solid h-max lg:h-full lg:w-auto border-lil-forest rounded-2xl"
                        >
                          <source
                            src="/assets/sneak_peeks.mp4"
                            type="video/mp4"
                          />
                        </video>
                      </div>

                      {/* Mint Details */}
                      <div className="flex flex-col items-center justify-center gap-6 px-2 py-4 text-center border-4 border-solid lg:px-8 bg-opacity-70 border-lil-forest bg-lil-mint rounded-2xl">
                        {/* Already Minted */}
                        <div className="flex flex-col w-full">
                          <span className="font-bold">Minted</span>
                          <span>
                            {lfbData?.currSupply} / {lfbData?.maxSupply}
                          </span>
                        </div>
                        {/* Mint Count */}

                        {/* Counter */}
                        <div className="flex flex-col">
                          <span className="font-bold">Amount to mint</span>
                          {currMintPhase === Phases.OG_FARMER ? (
                            <div className="text-2xl">
                              {address
                                ? getOgFarmerMintCount(address?.toString())
                                : 0}
                            </div>
                          ) : currMintPhase === Phases.OG_LIL_PASS ? (
                            <div className="text-2xl">3 Free Mints</div>
                          ) : (
                            <div className="grid items-center justify-center w-full grid-cols-3 text-white lg:grid-cols-4 ">
                              <Button
                                variant="green"
                                className="text-sm rounded-none rounded-bl-xl rounded-tl-xl lg:text-2xl"
                                onClick={() => setCount(count - 1)}
                                disabled={count === 1}
                              >
                                -
                              </Button>
                              <div className="flex items-center justify-center w-full h-full col-span-1 text-black bg-white lg:col-span-2">
                                {count}
                              </div>
                              <Button
                                variant="forest"
                                className="text-sm rounded-none rounded-br-xl rounded-tr-xl lg:text-2xl"
                                onClick={() => setCount(count + 1)}
                                disabled={
                                  count >=
                                  (mintPhaseData?.maxWallet ?? 0) -
                                    userMintCount
                                }
                              >
                                +
                              </Button>
                            </div>
                          )}
                        </div>

                        {/* Mint Button */}
                        <Button
                          variant="orange"
                          onClick={handleMint}
                          disabled={mintPhaseData?.maxWallet === 0}
                          className="relative flex items-center justify-center rounded-xl"
                        >
                          {isLoading && (
                            <LoaderSVG className="absolute left-0 w-5 h-5 ml-4 text-white animate-spin rounded-xl" />
                          )}
                          <span>Mint</span>
                        </Button>
                      </div>
                    </div>
                    {isDesktop && (
                      <span className="my-4 text-sm italic font-bold">
                        Wait! Take a video and share your minting experience on
                        Twitter. They&lsquo;re missing out! 👀🚀
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* Video BG */}
      {!shouldReveal && (
        <video
          autoPlay
          loop={!hasMinted}
          muted
          playsInline
          className={`fixed bottom-0 z-10 max-w-none`}
          ref={videoRef}
        >
          <source
            src={hasMinted ? '/assets/BG_2.mp4' : '/assets/BG_1.mp4'}
            type="video/mp4"
          />
        </video>
      )}

      {/* After Mint, Show Reveal */}
      {shouldReveal && (
        <div className="relative bg-[url('/assets/Innovart.png')] h-screen bg-center bg-fixed bg-cover bg-no-repeat z-40 flex overflow-auto justify-center lg:items-center w-screen py-20">
          {/* Lil Pass Container */}

          <div className="flex flex-col items-center justify-center h-full">
            <h2 className="px-4 py-4 text-2xl font-bold text-white shadow-2xl lg:px-8 lg:py-8 lg:text-4xl font-roundo bg-lil-forest rounded-2xl">
              🎉 Welcome to Innovart! 🎉
            </h2>

            <div className="flex flex-row items-center">
              <ArrowLeftSVG
                width={60}
                height={60}
                className="cursor-pointer hover:brightness-125"
                onClick={slideLeft}
              />
              <div className="z-40 flex flex-row items-center lg:justify-center gap-8 w-full px-4 lg:px-10 py-4 lg:py-8 max-w-[60vw]">
                <div
                  ref={sliderRef}
                  className="flex scroll-smooth overflow-x-auto py-12 snap-center lg:px-10 items-center w-full h-full gap-10 max-w-[25rem] overflow-hidden flex-nowrap"
                >
                  {metadata?.map((data, key) => (
                    <div
                      key={key}
                      className="flex z-50 w-full flex-col items-center justify-center gap-2 lg:min-w-[18rem] min-w-[12rem]"
                    >
                      <Image
                        id={`lfb-${key}`}
                        key={data.id}
                        src={data.image}
                        alt={data.image}
                        width={800}
                        height={800}
                        loading="eager"
                        blurDataURL={'/assets/lfb-unrevealed.png'}
                        placeholder="blur"
                        className="border-4 border-solid shadow-2xl border-lil-forest bg-[url('/assets/lfb-unrevealed.png')] bg-cover"
                      />
                      <span className="px-4 py-2 font-bold shadow-2xl font-roundo bg-lil-mint">
                        {data.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <ArrowRightSVG
                width={60}
                height={60}
                className="cursor-pointer hover:brightness-125"
                onClick={slideRight}
              />
            </div>
            <div className="my-2 italic text-center text-white underline">
              Reveal might take a few seconds.
              <br />
              Refresh to mint again.
            </div>

            <LinkButton
              variant="orange"
              href="https://opensea.io/account?tab=activity&search[chains][0]=ETHEREUM"
              target="_blank"
              className="z-50 max-w-[20rem] mx-auto my-8 shadow-2xl rounded-xl"
            >
              View on OpenSea
            </LinkButton>
          </div>
        </div>
      )}
    </main>
  )
}

export default App

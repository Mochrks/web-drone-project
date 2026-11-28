const styles = {
  boxWidth: "max-w-[1280px] w-full mx-auto",

  heading2:
    "font-poppins font-semibold text-[32px] xs:text-[40px] sm:text-[46px] text-white leading-[1.2] w-full",
  paragraph: "font-poppins font-normal text-dimWhite text-[15px] sm:text-[17px] leading-[1.75]",

  flexCenter: "flex justify-center items-center",
  flexStart: "flex justify-center items-start",
  flexEnd: "flex justify-center items-end",

  paddingX: "sm:px-12 md:px-16 px-5",
  paddingY: "sm:py-16 py-10",
  padding: "sm:px-12 px-5 sm:py-12 py-8",

  marginX: "sm:mx-16 mx-5",
  marginY: "sm:my-16 my-8",
} as const;

export const layout = {
  section: `flex md:flex-row flex-col ${styles.paddingY} gap-10 md:gap-12`,
  sectionReverse: `flex md:flex-row flex-col-reverse ${styles.paddingY} gap-10 md:gap-12 items-center`,

  sectionImgReverse: `flex-1 flex ${styles.flexCenter} relative`,
  sectionImg: `flex-1 flex ${styles.flexCenter} relative`,

  sectionInfo: `flex-1 ${styles.flexStart} flex-col`,
} as const;

export default styles;

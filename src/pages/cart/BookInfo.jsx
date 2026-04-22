import BookCard from '../../components/cart/BookCard'
import b1 from '../../assets/b1.png'
import b5 from '../../assets/b5.jpg'

export default function BookInfo() {
  return (
    <div className='w-full lg:h-164.75 md:h-200  bg-[#F5F5F5] flex lg:flex-col md:flex-wrap justify-center'>
        <div className='max-w-330 mx-auto '>
        <h1 className="font-bold text-[26px] leading-[100%] tracking-[0px] font-sans  ml-8 mb-4 md:pt-16 ">Recommended For You</h1>
        <div className='lg:flex lg:flex-nowrap md:flex-wrap  justify-center gap-8 ' >
            <BookCard BookImage={b1} Heading="Rich Dad And Poor Dad" Author="Robert T. Kiyosanki" Info="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo. Aliquam in justo varius, Aliquam in justo varius," Price="$30.00"/>
            <BookCard BookImage={b5} Heading="The Design Of Books" Author="Debbie Berne" Info="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo. Aliquam in justo varius, Aliquam in justo varius," Price="$40.00"/>
        </div>

        </div>

    </div>
  )
}
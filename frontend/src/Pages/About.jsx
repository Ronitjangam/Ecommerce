import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t ">
        <Title text1={'About'} text2={'Us'}/>
      </div>

      <div className="flex flex-col sm:flex-row mt-10 gap-16">
        <img className="w-full sm:w-[450px]" src={assets.about_img} alt="" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam, excepturi dignissimos? Nisi vitae officia distinctio voluptatum sunt, blanditiis nesciunt quae.</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab earum, perspiciatis recusandae nesciunt eligendi quasi cumque cum ex ullam corporis.</p>
        <b className="text-gray-800">Our Mission</b>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, quam harum ratione, velit atque nesciunt sit optio similique molestiae dignissimos vel, delectus placeat dolores asperiores quidem dolor. Quisquam, labore vero?</p>
        </div>
      </div>


      <div className="text-xl py-10">
        <Title text1={'Why'} text2={'Choose US'}/>
      </div>
      <div className="flex flex-col sm:flex-row mb-20 gap-2 text-sm text-gray-600">
        <div className="flex flex-col border border-gray-300 sm:px-16 py-10 gap-5">
          <b>Quality Assurance</b>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique iste est possimus autem vero non numquam architecto assumenda facilis amet.</p>
        </div>
        <div className="flex flex-col border sm:px-16 border-gray-300  py-10  gap-5">
          <b>Convinience</b>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique iste est possimus autem vero non numquam architecto assumenda facilis amet.</p>
        </div>
        <div className="flex flex-col border sm:px-16 border-gray-300  py-10  gap-5">
          <b>Exceptional Customer Service</b>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique iste est possimus autem vero non numquam architecto assumenda facilis amet.</p>
        </div>
      </div>
      <NewsletterBox/>
    </div>
  );
};

export default About;
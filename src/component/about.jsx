import {
  motion,
  useScroll,
  useTransform
} from "framer-motion";


import {
  HiArrowRight,
  HiShieldCheck,
  HiUserGroup,
  HiClock,
  HiStar
} from "react-icons/hi";



const stats=[

{
value:"10+",
label:"Years Of Excellence",
icon:HiClock
},

{
value:"50K+",
label:"Premium Journeys",
icon:HiUserGroup
},

{
value:"100+",
label:"Luxury Fleet",
icon:HiStar
},

{
value:"24/7",
label:"Personal Assistance",
icon:HiShieldCheck
}

];






const About=()=>{


const {
scrollYProgress
}=useScroll();



const heroScale=useTransform(
scrollYProgress,
[0,.5],
[1,1.35]
);



const imageRotate=useTransform(
scrollYProgress,
[0,1],
[0,5]
);



return(


<section

className="
relative
overflow-hidden
bg-[#010101]
text-white
"

>


{/* GOLD LIGHT ATMOSPHERE */}


<div

className="
absolute
top-0
left-1/2
h-[900px]
w-[900px]
-translate-x-1/2
rounded-full
bg-yellow-500/10
blur-[250px]
"

/>





{/* HERO FILM SECTION */}



<section

className="
relative
h-screen
overflow-hidden
"

>


<motion.img

style={{
scale:heroScale
}}

src="
https://images.unsplash.com/photo-1503376780353-7e6692767b70
"

className="
absolute
inset-0
h-full
w-full
object-cover
opacity-50
"

/>



<div

className="
absolute
inset-0
bg-gradient-to-r
from-black
via-black/50
to-black
"

/>



<div

className="
absolute
bottom-24
left-8
max-w-[1400px]
"

>


<p

className="
text-xs
tracking-[25px]
text-yellow-400
"

>

THE EAZY STORY

</p>



<h1

className="
mt-12
text-[90px]
font-extralight
uppercase
leading-[0.75]
md:text-[220px]
"

>


DRIVE


<span

className="
block
ml-20
font-bold
text-white/20
"

>

THE


</span>


MOMENT


</h1>


</div>



</section>










{/* BRAND PHILOSOPHY */}



<section

className="
mx-auto
max-w-[1500px]
px-8
py-52
"

>


<div

className="
grid
gap-20
lg:grid-cols-2
"

>


<motion.h2


initial={{
opacity:0,
y:80
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

className="
text-6xl
font-light
leading-tight
md:text-8xl
"

>


We don't
offer rides.


<span

className="
block
italic
text-yellow-400
"

>

We create

</span>


memories.


</motion.h2>







<motion.div

initial={{
opacity:0,
x:80
}}

whileInView={{
opacity:1,
x:0
}}

viewport={{
once:true
}}

className="
flex
items-center
text-xl
leading-9
text-white/40
"

>


EazyRide represents a new generation
of luxury mobility where every detail
is designed around comfort, elegance
and trust.

<br/><br/>

From executive travel to personal
journeys, every experience carries
our commitment towards excellence.


</motion.div>


</div>


</section>









{/* CINEMATIC IMAGE */}



<section

className="
px-8
"

>


<motion.div

style={{
rotate:imageRotate
}}

className="
relative
h-[750px]
overflow-hidden
rounded-[100px]
"

>


<img

src="
https://images.unsplash.com/photo-1492144534655-ae79c964c9d7
"

className="
h-full
w-full
object-cover
"

alt=""
/>



<div

className="
absolute
inset-0
bg-gradient-to-t
from-black
via-black/20
to-transparent
"

/>






<div

className="
absolute
bottom-16
left-16
max-w-xl
"

>


<p

className="
tracking-[15px]
text-xs
text-yellow-400
"

>

OUR PROMISE

</p>



<h3

className="
mt-8
text-5xl
font-light
"

>


Luxury is not
the vehicle.


<span

className="
block
italic
"

>

Luxury is the feeling.

</span>


</h3>



</div>



</motion.div>



</section>









{/* EXPERIENCE NUMBERS */}



<section

className="
mx-auto
max-w-[1500px]
px-8
py-60
"

>


<div

className="
grid
gap-20
md:grid-cols-4
"

>


{

stats.map((item,index)=>{


const Icon=item.icon;


return(


<motion.div

key={item.label}

initial={{
opacity:0,
y:80
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
delay:index*.2
}}

className="
relative
border-t
border-white/20
pt-10
"

>


<Icon

size={35}

className="
text-yellow-400
"

/>



<h3

className="
mt-10
text-7xl
font-light
"

>

{item.value}

</h3>



<p

className="
mt-3
uppercase
tracking-[5px]
text-xs
text-white/40
"

>

{item.label}

</p>



</motion.div>


)


})


}



</div>


</section>









{/* FINAL BRAND STATEMENT */}



<section

className="
pb-40
text-center
"

>


<p

className="
tracking-[25px]
text-xs
text-white/30
"

>

EAZY RIDE

</p>



<h2

className="
mt-12
text-7xl
font-extralight
uppercase
md:text-[180px]
"

>


BEYOND


<span

className="
block
italic
text-yellow-400
"

>

TRANSPORTATION

</span>


</h2>



<button

className="
group
mt-16
inline-flex
items-center
gap-5
rounded-full
border
border-white/20
px-12
py-6
transition
hover:bg-white
hover:text-black
"

>

Discover Our Story


<HiArrowRight

className="
transition
group-hover:translate-x-3
"

/>


</button>


</section>






</section>


)

}


export default About;
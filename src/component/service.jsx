import {
  motion
} from "framer-motion";


import {
  HiArrowRight,
  HiBriefcase,
  HiGlobeAlt,
  HiUserGroup,
  HiClock
} from "react-icons/hi";



const services=[

{
number:"01",
title:"Corporate Travel",
subtitle:"EXECUTIVE MOBILITY",
desc:"Professional chauffeur experiences designed for leaders, meetings and premium business journeys.",
icon:HiBriefcase
},


{
number:"02",
title:"Airport Transfer",
subtitle:"FIRST CLASS ARRIVAL",
desc:"Luxury airport transportation where precision timing meets effortless comfort.",
icon:HiGlobeAlt
},


{
number:"03",
title:"Luxury Events",
subtitle:"MOMENTS OF ELEGANCE",
desc:"Create unforgettable entrances with premium vehicles crafted for special occasions.",
icon:HiUserGroup
},


{
number:"04",
title:"Road Escape",
subtitle:"PRIVATE ADVENTURES",
desc:"Long journeys transformed into relaxing luxury experiences.",
icon:HiClock
}

];





const Services=()=>{


return(

<section

className="
relative
overflow-hidden
bg-[#050505]
py-40
"

>





{/* TOP TITLE */}



<div

className="
mx-auto
max-w-[1500px]
px-8
"

>


<div

className="
mb-48
"

>


<p

className="
text-[11px]
tracking-[20px]
uppercase
text-white/40
"

>

EAZY RIDE SERVICES

</p>



<h2

className="
mt-10
text-[90px]
font-light
uppercase
leading-[0.8]
text-white
md:text-[180px]
"

>

Luxury


<span

className="
block
ml-20
font-bold
text-white/20
"

>

Without

</span>


Limits


</h2>



</div>









{/* SERVICES */}



<div

className="
space-y-36
"

>


{

services.map((item,index)=>{


const Icon=item.icon;


return(


<motion.div


key={item.number}


initial={{

opacity:0,
y:120

}}


whileInView={{

opacity:1,
y:0

}}


viewport={{

once:true,
amount:.3

}}


transition={{

duration:1

}}



className="
group
relative
"

>





{/* BIG NUMBER */}



<div

className="
absolute
left-0
top-0
text-[220px]
font-black
text-white/[0.035]
"

>

{item.number}

</div>







<div

className="
relative
grid
gap-10
border-b
border-white/10
pb-20
pt-24
lg:grid-cols-[120px_1fr_300px]
lg:items-center
"

>







{/* ICON */}



<div>


<div

className="
flex
h-24
w-24
items-center
justify-center
rounded-full
border
border-white/20
text-white
transition
duration-700
group-hover:rotate-180
group-hover:bg-white
group-hover:text-black
"

>

<Icon size={35}/>

</div>


</div>









{/* CONTENT */}



<div>


<p

className="
text-xs
tracking-[10px]
text-white/40
"

>

{item.subtitle}

</p>




<h3

className="
mt-6
text-5xl
font-normal
text-white
transition
duration-700
group-hover:translate-x-6
md:text-8xl
"

>

{item.title}


</h3>






<p

className="
mt-8
max-w-xl
text-lg
leading-8
text-white/40
"

>

{item.desc}

</p>




</div>









{/* ACTION */}



<div

className="
flex
justify-start
lg:justify-end
"

>


<button

className="
group/button
flex
items-center
gap-5
rounded-full
border
border-white/20
px-10
py-5
text-white
transition
duration-500
hover:bg-white
hover:text-black
"

>


Discover


<HiArrowRight

className="
transition
group-hover/button:translate-x-3
"

/>


</button>


</div>








</div>







{/* MOVING LIGHT */}



<motion.div

animate={{

x:[
"-100%",
"100%"
]

}}

transition={{

duration:5,
repeat:Infinity,
ease:"linear"

}}


className="
absolute
bottom-0
left-0
h-[1px]
w-full
bg-gradient-to-r
from-transparent
via-white
to-transparent
opacity-30
"

/>





</motion.div>


)


})


}



</div>









{/* END SECTION */}



<div

className="
mt-60
text-center
"

>


<p

className="
text-xs
tracking-[18px]
text-white/30
"

>

PREMIUM MOBILITY

</p>



<h3

className="
mt-10
text-6xl
font-light
uppercase
text-white
md:text-[130px]
"

>


EVERY RIDE


<span

className="
block
italic
text-white/30
"

>

HAS A STORY

</span>


</h3>



</div>








</div>







</section>

)

}


export default Services;
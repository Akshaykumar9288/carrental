import {
  motion,
  useScroll,
  useTransform
} from "framer-motion";


import {
  HiArrowRight,
  HiUsers,
  HiLightningBolt,
  HiChevronRight
} from "react-icons/hi";



const vehicles = [

{
name:"BMW X7",
tag:"THE EXECUTIVE SUV",
image:"https://i.pinimg.com/736x/7c/bc/3c/7cbc3cf95761b1bdc4e7d4c994f2835e.jpg",
power:"340 HP",
seat:"7 PERSON",
price:"999"
},


{
name:"Toyota Fortuner",
tag:"THE ADVENTURE ICON",
image:"https://i.pinimg.com/736x/9c/1d/e1/9c1de1d2478591c9e843e5f6d3f068f5.jpg",
power:"201 HP",
seat:"7 PERSON",
price:"699"
},


{
name:"Tata Nexon",
tag:"URBAN PERFORMANCE",
image:"https://i.pinimg.com/736x/87/01/a0/8701a04cca485f7684a0781e3588a9ab.jpg",
power:"118 HP",
seat:"5 PERSON",
price:"499"
}

];





const Fleet =()=>{


const {
scrollYProgress
}=useScroll();



const titleScale = useTransform(
scrollYProgress,
[0,.4],
[1,.8]
);



return (


<section
className="
relative
overflow-hidden
bg-[#020202]
py-32
"
>



{/* CINEMATIC LIGHT */}



<motion.div

animate={{
x:[
"-50%",
"50%",
"-50%"
]
}}

transition={{
duration:15,
repeat:Infinity,
ease:"linear"
}}

className="
absolute
top-40
left-0
h-[2px]
w-full
bg-gradient-to-r
from-transparent
via-yellow-400
to-transparent
opacity-40
"

/>





<motion.div

animate={{
scale:[
1,
1.5,
1
]
}}

transition={{
duration:10,
repeat:Infinity
}}

className="
absolute
right-0
top-20
h-[600px]
w-[600px]
rounded-full
bg-yellow-500/20
blur-[200px]
"

/>






<div
className="
relative
z-10
mx-auto
max-w-[1500px]
px-6
"
>




{/* HEADER */}


<motion.div

style={{
scale:titleScale
}}

className="
text-center
"

>


<p
className="
text-[11px]
tracking-[15px]
uppercase
text-yellow-400
"
>

EAZY RIDE GARAGE

</p>



<h2

className="
mt-8
font-serif
text-7xl
leading-none
text-white
md:text-[150px]
"

>


THE


<span
className="
block
italic
text-white/30
"
>

ULTIMATE

</span>


FLEET


</h2>



<p

className="
mx-auto
mt-10
max-w-xl
text-white/50
"

>

A collection of extraordinary vehicles
crafted for people who demand comfort,
performance and elegance.

</p>



</motion.div>










{/* VEHICLE SHOWCASE */}



<div
className="
mt-40
space-y-40
"
>


{
vehicles.map((car,index)=>(


<motion.div


key={car.name}


initial={{
opacity:0,
scale:.9
}}

whileInView={{
opacity:1,
scale:1
}}

viewport={{
once:true,
amount:.3
}}

transition={{
duration:1.2
}}



className="
relative
"

>



{/* BIG IMAGE */}



<div

className="
relative
h-[600px]
overflow-hidden
rounded-[60px]
border
border-white/10
"

>



<motion.img

src={car.image}

whileHover={{
scale:1.08
}}

transition={{
duration:1.2
}}

className="
h-full
w-full
object-cover
"

/>



{/* BLACK FADE */}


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



</div>









{/* FLOATING PANEL */}



<motion.div


initial={{
y:100,
opacity:0
}}

whileInView={{
y:0,
opacity:1
}}

transition={{
delay:.3,
duration:1
}}

className={`
absolute
bottom-[-80px]
left-1/2
w-[90%]
max-w-4xl
-translate-x-1/2
rounded-[35px]
border
border-white/20
bg-white/10
p-8
backdrop-blur-3xl
${index%2===0 ? "" : "md:w-[850px]"}
`}


>


<div

className="
flex
flex-col
justify-between
gap-8
md:flex-row
md:items-center
"

>



<div>


<p

className="
text-xs
tracking-[8px]
text-yellow-400
"

>

{car.tag}

</p>




<h3

className="
mt-4
text-5xl
font-bold
text-white
md:text-7xl
"

>

{car.name}

</h3>


</div>









<div
className="
grid
grid-cols-2
gap-8
"
>


<div>

<p
className="
text-xs
text-white/40
"
>

ENGINE

</p>


<h4
className="
mt-2
text-2xl
text-white
"
>

{car.power}

</h4>


</div>





<div>

<p
className="
text-xs
text-white/40
"
>

CAPACITY

</p>


<h4
className="
mt-2
text-2xl
text-white
"
>

{car.seat}

</h4>


</div>


</div>




</div>







<div

className="
mt-8
flex
items-center
justify-between
border-t
border-white/20
pt-6
"

>



<div>


<p
className="
text-white/40
"
>

Starting At

</p>


<h4
className="
text-4xl
font-bold
text-white
"
>

₹{car.price}/day

</h4>


</div>






<button

className="
group
flex
items-center
gap-3
rounded-full
bg-white
px-8
py-4
font-semibold
text-black
transition
hover:bg-yellow-400
"

>


Reserve


<HiArrowRight

className="
transition
group-hover:translate-x-2
"

/>


</button>



</div>




</motion.div>





</motion.div>


))
}


</div>










{/* FINAL CTA */}



<div
className="
mt-40
flex
justify-center
"
>


<button

className="
group
flex
items-center
gap-5
rounded-full
border
border-white/20
px-14
py-6
text-white
transition
hover:bg-white
hover:text-black
"

>


View Complete Collection


<HiChevronRight

className="
transition
group-hover:translate-x-3
"

/>


</button>



</div>






</div>





</section>

)

}


export default Fleet;
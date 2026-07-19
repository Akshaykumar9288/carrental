import {
  motion
} from "framer-motion";


import {
  HiArrowRight,
  HiLocationMarker,
  HiPhone,
  HiMail
} from "react-icons/hi";




const Footer=()=>{


return(


<footer

className="
relative
overflow-hidden
bg-[#020202]
text-white
pt-32
"

>


{/* GOLD LIGHT */}



<div

className="
absolute
top-0
left-1/2
h-[600px]
w-[600px]
-translate-x-1/2
rounded-full
bg-yellow-500/10
blur-[220px]
"

/>







<div

className="
relative
mx-auto
max-w-[1500px]
px-8
"

>





{/* FINAL CTA */}



<motion.div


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
border-b
border-white/10
pb-32
text-center
"

>


<p

className="
text-xs
tracking-[25px]
uppercase
text-yellow-400
"

>

READY TO RIDE

</p>




<h2

className="
mt-10
text-7xl
font-extralight
uppercase
leading-[0.85]
md:text-[150px]
"

>


START


<span

className="
block
italic
text-white/20
"

>

YOUR


</span>


JOURNEY


</h2>





<button

className="
group
mt-14
inline-flex
items-center
gap-6
rounded-full
border
border-white/20
px-12
py-6
transition
duration-500
hover:bg-yellow-400
hover:text-black
"

>


Book Your Ride


<HiArrowRight

className="
transition
group-hover:translate-x-3
"

/>


</button>



</motion.div>









{/* MAIN FOOTER */}



<div

className="
grid
gap-16
py-20
md:grid-cols-4
"

>






{/* BRAND */}



<div

className="
md:col-span-1
"

>


<h3

className="
text-5xl
font-light
tracking-tight
"

>


EAZY


<span

className="
text-yellow-400
"

>

RIDE

</span>


</h3>




<p

className="
mt-8
leading-8
text-white/40
"

>


Premium chauffeur driven
mobility experiences crafted
for comfort, luxury and trust.

</p>



</div>









{/* NAVIGATION */}



<div>


<h4

className="
text-xs
tracking-[8px]
text-white/40
"

>

EXPLORE

</h4>



<ul

className="
mt-8
space-y-5
text-white/70
"

>


<li className="hover:text-yellow-400 transition">
Home
</li>

<li className="hover:text-yellow-400 transition">
About
</li>

<li className="hover:text-yellow-400 transition">
Services
</li>

<li className="hover:text-yellow-400 transition">
Fleet
</li>

<li className="hover:text-yellow-400 transition">
Contact
</li>


</ul>


</div>










{/* SERVICES */}



<div>


<h4

className="
text-xs
tracking-[8px]
text-white/40
"

>

SERVICES

</h4>



<ul

className="
mt-8
space-y-5
text-white/70
"

>


<li>
Corporate Travel
</li>


<li>
Airport Transfer
</li>


<li>
Luxury Events
</li>


<li>
Outstation Trips
</li>


<li>
Premium Chauffeur
</li>



</ul>



</div>









{/* CONTACT */}



<div>


<h4

className="
text-xs
tracking-[8px]
text-white/40
"

>

CONTACT

</h4>




<div

className="
mt-8
space-y-6
text-white/60
"

>


<div

className="
flex
gap-4
items-center
"

>

<HiLocationMarker

className="
text-yellow-400
"

/>


Location


</div>





<div

className="
flex
gap-4
items-center
"

>

<HiPhone

className="
text-yellow-400
"

/>


+91 xxxxxxxxx


</div>





<div

className="
flex
gap-4
items-center
"

>

<HiMail

className="
text-yellow-400
"

/>


Email


</div>



</div>



</div>







</div>









{/* BOTTOM BAR */}



<div

className="
border-t
border-white/10
py-8
flex
flex-col
gap-5
text-sm
text-white/30
md:flex-row
md:justify-between
"

>


<p>

© 2026 EazyRide. All Rights Reserved.

</p>



<div

className="
flex
gap-8
"

>


<span className="hover:text-white transition">
Instagram
</span>


<span className="hover:text-white transition">
Facebook
</span>


<span className="hover:text-white transition">
LinkedIn
</span>


</div>



</div>








</div>






{/* HUGE BACKGROUND TEXT */}



<h1

className="
pointer-events-none
absolute
bottom-[-80px]
left-1/2
-translate-x-1/2
whitespace-nowrap
text-[220px]
font-black
text-white/[0.03]
"

>


EAZY RIDE


</h1>






</footer>


)

}


export default Footer;
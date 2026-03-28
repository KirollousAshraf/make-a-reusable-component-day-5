import { useState } from "react";
import PropTypes from "prop-types";

const containerStyle = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
};

const starContainerStyle = {
  display: "flex",
  gap: "4px",
};

// PropTypes : الفكرة من PropTypes  اني هي بتعمل check علي types بتاعت props لما واحد زي consumer يدخل values لل props فتعتبر زي typechecking ازاي بنستخدم PropTypes ده :
// 1) import for the libaray is PropTypes
// 2) نشوف component اللي انت عايز تعمل عليه proptype تعمل كده
// 3) في اوقات ممكن نستخدم اني prop isRequired بس الحالة بتاعتنا ده لا مش لازم علشان انت حاطط default value
StarRating.propTypes = {
  maxRating: PropTypes.number.isRequired,
  size: PropTypes.number,
  defaultRating: PropTypes.number,
  className: PropTypes.string,
  color: PropTypes.string,
};

// انا عملت default value لل maxrating بتاعي علشان ممكن user ميعملش send لل rating فاعملت handle للموضوع ده
export default function StarRating({
  maxRating = 5,
  color = "#fcc419",
  size = 48,
  className = "",
  defaultRating = 0, // في اوقات هتحتاج انك تحطي prop جواه intial state بس ده مش دائما بيحصل كده علشان اخلي بس consumer يتحكم في الموضوع ده
  // onMovieRating,
}) {
  const [rating, setRating] = useState(defaultRating); // هو عمل state ده علشان لما user يضغط علي star يعمل يخليني اعرف rating بتاع رقم star عن طريق index بتاع array
  const [tempRating, setTempRating] = useState(0); // انا هنا عملت state جديدة دورة اني بتعمل زي تعرض رقم موقت لمااجي اقف علي star معينة بمعني اعمل hover فبيعرض رقم بتاع star اللي بيكون عليه hover ده

  // انا هنا رجعت object بتاع style تاني علشان لازم انا استخدم props بتاعتي جواه component مش هينفع برا
  const textStyle = {
    lineHeight: "1",
    margin: "0",
    color,
    size: `${size / 1.5}px`,
  };

  function handleRating(rating) {
    setRating(rating);
    // onMovieRating(rating);
  }

  return (
    <div style={containerStyle} className={className}>
      <div style={starContainerStyle}>
        {/* انا لية عملت الفكرة بتاعت array.from() علشان احل مشكلة بتاعت اني ماعملش data manualy بمعني مفضلش اعمل اكرر star manualy لا فانا عملت array.from() لاني هي :
        1) بتخود parameter ممكن يكون object فبيتحول الي array فانت تقدر تعمل loop عليه عادي 
        2) فانت parameter تاني بيكون عبارة عن mapfun فبقدر loop علي array 
      */}
        {Array.from({ length: maxRating }, (_, i) => (
          <Star
            key={i}
            //  لوا في hover اعرض temprating اللي بيوقف عليه لوا لا استخدم rating الحقيقي اللي user اختارة
            full={tempRating ? tempRating >= i + 1 : rating >= i + 1}
            onRating={() => handleRating(i + 1)}
            onHoverin={() => setTempRating(i + 1)}
            onHoverout={() => setTempRating(0)}
            color={color}
            size={size}
          />
        ))}
      </div>
      <p style={textStyle}>{tempRating || rating || ""}</p>{" "}
      {/* انا عملت اية كده عرفت state variable بتاعي في كود jsx بس انا مش 0 يكون ظاهر في كود لا يكون زي string فاضي "" فاعملت short circuiting ب || */}
    </div>
  );
}

function Star({ onRating, full, onHoverin, onHoverout, color, size }) {
  const starStyle = {
    width: `${size}px`,
    height: `${size}px`,
    display: "block",
    cursor: "pointer",
  };

  return (
    <span
      style={starStyle}
      onClick={onRating}
      role="button"
      onMouseEnter={onHoverin}
      onMouseLeave={onHoverout}
    >
      {full ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill={color}
          stroke={color}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke={color}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="{2}"
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
          />
        </svg>
      )}
    </span>
  );
}

// 👀👀

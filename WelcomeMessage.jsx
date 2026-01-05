{\rtf1\ansi\ansicpg1252\cocoartf2580
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red71\green137\blue205;\red255\green255\blue255;\red202\green202\blue202;
\red54\green192\blue160;\red194\green126\blue101;\red212\green212\blue212;\red167\green197\blue151;\red202\green202\blue202;
}
{\*\expandedcolortbl;;\cssrgb\c33936\c61427\c84130;\cssrgb\c100000\c100000\c100000;\cssrgb\c83229\c83229\c83125;
\cssrgb\c23956\c78894\c69047;\cssrgb\c80778\c56830\c46925;\cssrgb\c86370\c86370\c86262;\cssrgb\c71008\c80807\c65805;\cssrgb\c83137\c83137\c83137;
}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\sl420\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 React\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 'react'\cf7 \strokec7 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf7 \strokec7 \{\cf4 \strokec4  motion \cf7 \strokec7 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 'framer-motion'\cf7 \strokec7 ;\cf4 \strokec4 \
\
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 WelcomeMessage\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf7 \strokec7 ()\cf4 \strokec4  \cf7 \strokec7 =>\cf4 \strokec4  \cf7 \strokec7 \{\cf4 \strokec4 \
  \cf2 \strokec2 return\cf4 \strokec4  \cf7 \strokec7 (\cf4 \strokec4 \
    \cf7 \strokec7 <\cf4 \strokec4 motion\cf7 \strokec7 .\cf4 \strokec4 p\
      className\cf7 \strokec7 =\cf6 \strokec6 'text-sm text-white leading-5 w-full'\cf4 \strokec4 \
      initial\cf7 \strokec7 =\{\{\cf4 \strokec4  opacity\cf7 \strokec7 :\cf4 \strokec4  \cf8 \strokec8 0\cf4 \strokec4  \cf7 \strokec7 \}\}\cf4 \strokec4 \
      animate\cf7 \strokec7 =\{\{\cf4 \strokec4  opacity\cf7 \strokec7 :\cf4 \strokec4  \cf8 \strokec8 1\cf4 \strokec4  \cf7 \strokec7 \}\}\cf4 \strokec4 \
      transition\cf7 \strokec7 =\{\{\cf4 \strokec4  duration\cf7 \strokec7 :\cf4 \strokec4  \cf8 \strokec8 0.5\cf7 \strokec7 ,\cf4 \strokec4  delay\cf7 \strokec7 :\cf4 \strokec4  \cf8 \strokec8 0.8\cf4 \strokec4  \cf7 \strokec7 \}\}\cf4 \strokec4 \
    \cf7 \strokec7 >\cf4 \strokec4 \
      \cf5 \strokec5 Write\cf4 \strokec4  \cf2 \strokec2 in\cf4 \strokec4  the chat what you want to create\cf7 \strokec7 .\cf4 \strokec4 \
    \cf7 \strokec7 </\cf4 \strokec4 motion\cf7 \strokec7 .\cf4 \strokec4 p\cf7 \strokec7 >\cf4 \strokec4 \
  \cf7 \strokec7 );\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 \};\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 export\cf4 \strokec4  \cf2 \strokec2 default\cf4 \strokec4  \cf5 \strokec5 WelcomeMessage\cf7 \strokec7 ;\cf9 \cb1 \strokec9 \
}
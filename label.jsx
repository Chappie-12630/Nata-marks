{\rtf1\ansi\ansicpg1252\cocoartf2580
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red71\green137\blue205;\red255\green255\blue255;\red202\green202\blue202;
\red54\green192\blue160;\red194\green126\blue101;\red212\green212\blue212;}
{\*\expandedcolortbl;;\cssrgb\c33936\c61427\c84130;\cssrgb\c100000\c100000\c100000;\cssrgb\c83229\c83229\c83125;
\cssrgb\c23956\c78894\c69047;\cssrgb\c80778\c56830\c46925;\cssrgb\c86370\c86370\c86262;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\sl420\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 React\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 "react"\cf7 \strokec7 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf7 \strokec7 *\cf4 \strokec4  as \cf5 \strokec5 LabelPrimitive\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 "@radix-ui/react-label"\cf7 \strokec7 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf7 \strokec7 \{\cf4 \strokec4  cn \cf7 \strokec7 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 "@/lib/utils"\cf7 \strokec7 ;\cf4 \strokec4 \
\
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 Label\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 React\cf7 \strokec7 .\cf4 \strokec4 forwardRef\cf7 \strokec7 ((\{\cf4 \strokec4  className\cf7 \strokec7 ,\cf4 \strokec4  \cf7 \strokec7 ...\cf4 \strokec4 props \cf7 \strokec7 \},\cf4 \strokec4  ref\cf7 \strokec7 )\cf4 \strokec4  \cf7 \strokec7 =>\cf4 \strokec4  \cf7 \strokec7 (\cf4 \strokec4 \
  \cf7 \strokec7 <\cf5 \strokec5 LabelPrimitive\cf7 \strokec7 .\cf5 \strokec5 Root\cf4 \strokec4 \
    ref\cf7 \strokec7 =\{\cf4 \strokec4 ref\cf7 \strokec7 \}\cf4 \strokec4 \
    className\cf7 \strokec7 =\{\cf4 \strokec4 cn\cf7 \strokec7 (\cf4 \strokec4 \
      \cf6 \strokec6 "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"\cf7 \strokec7 ,\cf4 \strokec4 \
      className\
    \cf7 \strokec7 )\}\cf4 \strokec4 \
    \cf7 \strokec7 \{...\cf4 \strokec4 props\cf7 \strokec7 \}\cf4 \strokec4 \
  />\
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 ));\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 Label\cf7 \strokec7 .\cf4 \strokec4 displayName \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 LabelPrimitive\cf7 \strokec7 .\cf5 \strokec5 Root\cf7 \strokec7 .\cf4 \strokec4 displayName\cf7 \strokec7 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 export\cf4 \strokec4  \cf7 \strokec7 \{\cf4 \strokec4  \cf5 \strokec5 Label\cf4 \strokec4  \cf7 \strokec7 \};\cf4 \strokec4 \
}
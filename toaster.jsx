{\rtf1\ansi\ansicpg1252\cocoartf2580
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red71\green137\blue205;\red255\green255\blue255;\red202\green202\blue202;
\red212\green212\blue212;\red54\green192\blue160;\red194\green126\blue101;\red202\green202\blue202;}
{\*\expandedcolortbl;;\cssrgb\c33936\c61427\c84130;\cssrgb\c100000\c100000\c100000;\cssrgb\c83229\c83229\c83125;
\cssrgb\c86370\c86370\c86262;\cssrgb\c23956\c78894\c69047;\cssrgb\c80778\c56830\c46925;\cssrgb\c83137\c83137\c83137;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\sl420\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
  \cf6 \strokec6 Toast\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf6 \strokec6 ToastClose\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf6 \strokec6 ToastDescription\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf6 \strokec6 ToastProvider\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf6 \strokec6 ToastTitle\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf6 \strokec6 ToastViewport\cf5 \strokec5 ,\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/ui/toast'\cf5 \strokec5 ;\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4  useToast \cf5 \strokec5 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/ui/use-toast'\cf5 \strokec5 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 React\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'react'\cf5 \strokec5 ;\cf4 \strokec4 \
\
\cf2 \strokec2 export\cf4 \strokec4  \cf2 \strokec2 function\cf4 \strokec4  \cf6 \strokec6 Toaster\cf5 \strokec5 ()\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4  toasts \cf5 \strokec5 \}\cf4 \strokec4  \cf5 \strokec5 =\cf4 \strokec4  useToast\cf5 \strokec5 ();\cf4 \strokec4 \
\
  \cf2 \strokec2 return\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 \
    \cf5 \strokec5 <\cf6 \strokec6 ToastProvider\cf5 \strokec5 >\cf4 \strokec4 \
      \cf5 \strokec5 \{\cf4 \strokec4 toasts\cf5 \strokec5 .\cf4 \strokec4 map\cf5 \strokec5 ((\{\cf4 \strokec4  id\cf5 \strokec5 ,\cf4 \strokec4  title\cf5 \strokec5 ,\cf4 \strokec4  description\cf5 \strokec5 ,\cf4 \strokec4  action\cf5 \strokec5 ,\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 props \cf5 \strokec5 \})\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
        \cf2 \strokec2 return\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 \
          \cf5 \strokec5 <\cf6 \strokec6 Toast\cf4 \strokec4  key\cf5 \strokec5 =\{\cf4 \strokec4 id\cf5 \strokec5 \}\cf4 \strokec4  \cf5 \strokec5 \{...\cf4 \strokec4 props\cf5 \strokec5 \}>\cf4 \strokec4 \
            \cf5 \strokec5 <\cf4 \strokec4 div className\cf5 \strokec5 =\cf7 \strokec7 "grid gap-1"\cf5 \strokec5 >\cf4 \strokec4 \
              \cf5 \strokec5 \{\cf4 \strokec4 title \cf5 \strokec5 &&\cf4 \strokec4  \cf5 \strokec5 <\cf6 \strokec6 ToastTitle\cf5 \strokec5 >\{\cf4 \strokec4 title\cf5 \strokec5 \}</\cf6 \strokec6 ToastTitle\cf5 \strokec5 >\}\cf4 \strokec4 \
              \cf5 \strokec5 \{\cf4 \strokec4 description \cf5 \strokec5 &&\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 \
                \cf5 \strokec5 <\cf6 \strokec6 ToastDescription\cf5 \strokec5 >\{\cf4 \strokec4 description\cf5 \strokec5 \}</\cf6 \strokec6 ToastDescription\cf5 \strokec5 >\cf4 \strokec4 \
              \cf5 \strokec5 )\}\cf4 \strokec4 \
            \cf5 \strokec5 </\cf4 \strokec4 div\cf5 \strokec5 >\cf4 \strokec4 \
            \cf5 \strokec5 \{\cf4 \strokec4 action\cf5 \strokec5 \}\cf4 \strokec4 \
            \cf5 \strokec5 <\cf6 \strokec6 ToastClose\cf4 \strokec4  />\
          \cf5 \strokec5 </\cf6 \strokec6 Toast\cf5 \strokec5 >\cf4 \strokec4 \
        \cf5 \strokec5 );\cf4 \strokec4 \
      \cf5 \strokec5 \})\}\cf4 \strokec4 \
      \cf5 \strokec5 <\cf6 \strokec6 ToastViewport\cf4 \strokec4  />\
    \cf5 \strokec5 </\cf6 \strokec6 ToastProvider\cf5 \strokec5 >\cf4 \strokec4 \
  \cf5 \strokec5 );\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 \}\cf8 \cb1 \strokec8 \
}
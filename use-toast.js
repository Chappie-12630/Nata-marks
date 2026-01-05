{\rtf1\ansi\ansicpg1252\cocoartf2580
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red71\green137\blue205;\red255\green255\blue255;\red202\green202\blue202;
\red212\green212\blue212;\red194\green126\blue101;\red54\green192\blue160;\red167\green197\blue151;}
{\*\expandedcolortbl;;\cssrgb\c33936\c61427\c84130;\cssrgb\c100000\c100000\c100000;\cssrgb\c83229\c83229\c83125;
\cssrgb\c86370\c86370\c86262;\cssrgb\c80778\c56830\c46925;\cssrgb\c23956\c78894\c69047;\cssrgb\c71008\c80807\c65805;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\sl420\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4  useState\cf5 \strokec5 ,\cf4 \strokec4  useEffect \cf5 \strokec5 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 "react"\cf4 \strokec4 \
\
\cf2 \strokec2 const\cf4 \strokec4  \cf7 \strokec7 TOAST_LIMIT\cf4 \strokec4  \cf5 \strokec5 =\cf4 \strokec4  \cf8 \strokec8 1\cf4 \strokec4 \
\
\cf2 \strokec2 let\cf4 \strokec4  count \cf5 \strokec5 =\cf4 \strokec4  \cf8 \strokec8 0\cf4 \strokec4 \
\cf2 \strokec2 function\cf4 \strokec4  generateId\cf5 \strokec5 ()\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
  count \cf5 \strokec5 =\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 count \cf5 \strokec5 +\cf4 \strokec4  \cf8 \strokec8 1\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 %\cf4 \strokec4  \cf7 \strokec7 Number\cf5 \strokec5 .\cf7 \strokec7 MAX_VALUE\cf4 \strokec4 \
  \cf2 \strokec2 return\cf4 \strokec4  count\cf5 \strokec5 .\cf4 \strokec4 toString\cf5 \strokec5 ()\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 \}\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  toastStore \cf5 \strokec5 =\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
  state\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
    toasts\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 [],\cf4 \strokec4 \
  \cf5 \strokec5 \},\cf4 \strokec4 \
  listeners\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 [],\cf4 \strokec4 \
  \
  getState\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 ()\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  toastStore\cf5 \strokec5 .\cf4 \strokec4 state\cf5 \strokec5 ,\cf4 \strokec4 \
  \
  setState\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 nextState\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf5 \strokec5 (\cf2 \strokec2 typeof\cf4 \strokec4  nextState \cf5 \strokec5 ===\cf4 \strokec4  \cf6 \strokec6 'function'\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
      toastStore\cf5 \strokec5 .\cf4 \strokec4 state \cf5 \strokec5 =\cf4 \strokec4  nextState\cf5 \strokec5 (\cf4 \strokec4 toastStore\cf5 \strokec5 .\cf4 \strokec4 state\cf5 \strokec5 )\cf4 \strokec4 \
    \cf5 \strokec5 \}\cf4 \strokec4  \cf2 \strokec2 else\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
      toastStore\cf5 \strokec5 .\cf4 \strokec4 state \cf5 \strokec5 =\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 toastStore\cf5 \strokec5 .\cf4 \strokec4 state\cf5 \strokec5 ,\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 nextState \cf5 \strokec5 \}\cf4 \strokec4 \
    \cf5 \strokec5 \}\cf4 \strokec4 \
    \
    toastStore\cf5 \strokec5 .\cf4 \strokec4 listeners\cf5 \strokec5 .\cf4 \strokec4 forEach\cf5 \strokec5 (\cf4 \strokec4 listener \cf5 \strokec5 =>\cf4 \strokec4  listener\cf5 \strokec5 (\cf4 \strokec4 toastStore\cf5 \strokec5 .\cf4 \strokec4 state\cf5 \strokec5 ))\cf4 \strokec4 \
  \cf5 \strokec5 \},\cf4 \strokec4 \
  \
  subscribe\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 listener\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
    toastStore\cf5 \strokec5 .\cf4 \strokec4 listeners\cf5 \strokec5 .\cf4 \strokec4 push\cf5 \strokec5 (\cf4 \strokec4 listener\cf5 \strokec5 )\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  \cf5 \strokec5 ()\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
      toastStore\cf5 \strokec5 .\cf4 \strokec4 listeners \cf5 \strokec5 =\cf4 \strokec4  toastStore\cf5 \strokec5 .\cf4 \strokec4 listeners\cf5 \strokec5 .\cf4 \strokec4 filter\cf5 \strokec5 (\cf4 \strokec4 l \cf5 \strokec5 =>\cf4 \strokec4  l \cf5 \strokec5 !==\cf4 \strokec4  listener\cf5 \strokec5 )\cf4 \strokec4 \
    \cf5 \strokec5 \}\cf4 \strokec4 \
  \cf5 \strokec5 \}\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 \}\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 export\cf4 \strokec4  \cf2 \strokec2 const\cf4 \strokec4  toast \cf5 \strokec5 =\cf4 \strokec4  \cf5 \strokec5 (\{\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 props \cf5 \strokec5 \})\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  id \cf5 \strokec5 =\cf4 \strokec4  generateId\cf5 \strokec5 ()\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  update \cf5 \strokec5 =\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 props\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4 \
    toastStore\cf5 \strokec5 .\cf4 \strokec4 setState\cf5 \strokec5 ((\cf4 \strokec4 state\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 (\{\cf4 \strokec4 \
      \cf5 \strokec5 ...\cf4 \strokec4 state\cf5 \strokec5 ,\cf4 \strokec4 \
      toasts\cf5 \strokec5 :\cf4 \strokec4  state\cf5 \strokec5 .\cf4 \strokec4 toasts\cf5 \strokec5 .\cf4 \strokec4 map\cf5 \strokec5 ((\cf4 \strokec4 t\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4 \
        t\cf5 \strokec5 .\cf4 \strokec4 id \cf5 \strokec5 ===\cf4 \strokec4  id \cf5 \strokec5 ?\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 t\cf5 \strokec5 ,\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 props \cf5 \strokec5 \}\cf4 \strokec4  \cf5 \strokec5 :\cf4 \strokec4  t\
      \cf5 \strokec5 ),\cf4 \strokec4 \
    \cf5 \strokec5 \}))\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  dismiss \cf5 \strokec5 =\cf4 \strokec4  \cf5 \strokec5 ()\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  toastStore\cf5 \strokec5 .\cf4 \strokec4 setState\cf5 \strokec5 ((\cf4 \strokec4 state\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 (\{\cf4 \strokec4 \
    \cf5 \strokec5 ...\cf4 \strokec4 state\cf5 \strokec5 ,\cf4 \strokec4 \
    toasts\cf5 \strokec5 :\cf4 \strokec4  state\cf5 \strokec5 .\cf4 \strokec4 toasts\cf5 \strokec5 .\cf4 \strokec4 filter\cf5 \strokec5 ((\cf4 \strokec4 t\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  t\cf5 \strokec5 .\cf4 \strokec4 id \cf5 \strokec5 !==\cf4 \strokec4  id\cf5 \strokec5 ),\cf4 \strokec4 \
  \cf5 \strokec5 \}))\cf4 \strokec4 \
\
  toastStore\cf5 \strokec5 .\cf4 \strokec4 setState\cf5 \strokec5 ((\cf4 \strokec4 state\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 (\{\cf4 \strokec4 \
    \cf5 \strokec5 ...\cf4 \strokec4 state\cf5 \strokec5 ,\cf4 \strokec4 \
    toasts\cf5 \strokec5 :\cf4 \strokec4  \cf5 \strokec5 [\cf4 \strokec4 \
      \cf5 \strokec5 \{\cf4 \strokec4  \cf5 \strokec5 ...\cf4 \strokec4 props\cf5 \strokec5 ,\cf4 \strokec4  id\cf5 \strokec5 ,\cf4 \strokec4  dismiss \cf5 \strokec5 \},\cf4 \strokec4 \
      \cf5 \strokec5 ...\cf4 \strokec4 state\cf5 \strokec5 .\cf4 \strokec4 toasts\cf5 \strokec5 ,\cf4 \strokec4 \
    \cf5 \strokec5 ].\cf4 \strokec4 slice\cf5 \strokec5 (\cf8 \strokec8 0\cf5 \strokec5 ,\cf4 \strokec4  \cf7 \strokec7 TOAST_LIMIT\cf5 \strokec5 ),\cf4 \strokec4 \
  \cf5 \strokec5 \}))\cf4 \strokec4 \
\
  \cf2 \strokec2 return\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
    id\cf5 \strokec5 ,\cf4 \strokec4 \
    dismiss\cf5 \strokec5 ,\cf4 \strokec4 \
    update\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf5 \strokec5 \}\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 \}\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 export\cf4 \strokec4  \cf2 \strokec2 function\cf4 \strokec4  useToast\cf5 \strokec5 ()\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 [\cf4 \strokec4 state\cf5 \strokec5 ,\cf4 \strokec4  setState\cf5 \strokec5 ]\cf4 \strokec4  \cf5 \strokec5 =\cf4 \strokec4  useState\cf5 \strokec5 (\cf4 \strokec4 toastStore\cf5 \strokec5 .\cf4 \strokec4 getState\cf5 \strokec5 ())\cf4 \strokec4 \
  \
  useEffect\cf5 \strokec5 (()\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  unsubscribe \cf5 \strokec5 =\cf4 \strokec4  toastStore\cf5 \strokec5 .\cf4 \strokec4 subscribe\cf5 \strokec5 ((\cf4 \strokec4 state\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
      setState\cf5 \strokec5 (\cf4 \strokec4 state\cf5 \strokec5 )\cf4 \strokec4 \
    \cf5 \strokec5 \})\cf4 \strokec4 \
    \
    \cf2 \strokec2 return\cf4 \strokec4  unsubscribe\
  \cf5 \strokec5 \},\cf4 \strokec4  \cf5 \strokec5 [])\cf4 \strokec4 \
  \
  useEffect\cf5 \strokec5 (()\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  timeouts \cf5 \strokec5 =\cf4 \strokec4  \cf5 \strokec5 []\cf4 \strokec4 \
\
    state\cf5 \strokec5 .\cf4 \strokec4 toasts\cf5 \strokec5 .\cf4 \strokec4 forEach\cf5 \strokec5 ((\cf4 \strokec4 toast\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
      \cf2 \strokec2 if\cf4 \strokec4  \cf5 \strokec5 (\cf4 \strokec4 toast\cf5 \strokec5 .\cf4 \strokec4 duration \cf5 \strokec5 ===\cf4 \strokec4  \cf7 \strokec7 Infinity\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
        \cf2 \strokec2 return\cf4 \strokec4 \
      \cf5 \strokec5 \}\cf4 \strokec4 \
\
      \cf2 \strokec2 const\cf4 \strokec4  timeout \cf5 \strokec5 =\cf4 \strokec4  setTimeout\cf5 \strokec5 (()\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
        toast\cf5 \strokec5 .\cf4 \strokec4 dismiss\cf5 \strokec5 ()\cf4 \strokec4 \
      \cf5 \strokec5 \},\cf4 \strokec4  toast\cf5 \strokec5 .\cf4 \strokec4 duration \cf5 \strokec5 ||\cf4 \strokec4  \cf8 \strokec8 5000\cf5 \strokec5 )\cf4 \strokec4 \
\
      timeouts\cf5 \strokec5 .\cf4 \strokec4 push\cf5 \strokec5 (\cf4 \strokec4 timeout\cf5 \strokec5 )\cf4 \strokec4 \
    \cf5 \strokec5 \})\cf4 \strokec4 \
\
    \cf2 \strokec2 return\cf4 \strokec4  \cf5 \strokec5 ()\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
      timeouts\cf5 \strokec5 .\cf4 \strokec4 forEach\cf5 \strokec5 ((\cf4 \strokec4 timeout\cf5 \strokec5 )\cf4 \strokec4  \cf5 \strokec5 =>\cf4 \strokec4  clearTimeout\cf5 \strokec5 (\cf4 \strokec4 timeout\cf5 \strokec5 ))\cf4 \strokec4 \
    \cf5 \strokec5 \}\cf4 \strokec4 \
  \cf5 \strokec5 \},\cf4 \strokec4  \cf5 \strokec5 [\cf4 \strokec4 state\cf5 \strokec5 .\cf4 \strokec4 toasts\cf5 \strokec5 ])\cf4 \strokec4 \
\
  \cf2 \strokec2 return\cf4 \strokec4  \cf5 \strokec5 \{\cf4 \strokec4 \
    toast\cf5 \strokec5 ,\cf4 \strokec4 \
    toasts\cf5 \strokec5 :\cf4 \strokec4  state\cf5 \strokec5 .\cf4 \strokec4 toasts\cf5 \strokec5 ,\cf4 \strokec4 \
  \cf5 \strokec5 \}\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 \}\cf4 \strokec4 \
}
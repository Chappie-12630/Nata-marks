{\rtf1\ansi\ansicpg1252\cocoartf2580
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red71\green137\blue205;\red255\green255\blue255;\red202\green202\blue202;
\red54\green192\blue160;\red212\green212\blue212;\red194\green126\blue101;\red79\green122\blue61;\red167\green197\blue151;
\red202\green202\blue202;}
{\*\expandedcolortbl;;\cssrgb\c33936\c61427\c84130;\cssrgb\c100000\c100000\c100000;\cssrgb\c83229\c83229\c83125;
\cssrgb\c23956\c78894\c69047;\cssrgb\c86370\c86370\c86262;\cssrgb\c80778\c56830\c46925;\cssrgb\c37609\c54466\c30476;\cssrgb\c71008\c80807\c65805;
\cssrgb\c83137\c83137\c83137;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\sl420\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 React\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  useMemo \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'react'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  motion \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'framer-motion'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf5 \strokec5 Trophy\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Calendar\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Trash2\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Award\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 MapPin\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Gauge\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Medal\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Waves\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'lucide-react'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf5 \strokec5 Button\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/ui/button'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialog\cf6 \strokec6 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogAction\cf6 \strokec6 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogCancel\cf6 \strokec6 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogContent\cf6 \strokec6 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogDescription\cf6 \strokec6 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogFooter\cf6 \strokec6 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogHeader\cf6 \strokec6 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogTitle\cf6 \strokec6 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogTrigger\cf6 \strokec6 ,\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 "@/components/ui/alert-dialog"\cf6 \strokec6 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 Dashboard\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4  times\cf6 \strokec6 ,\cf4 \strokec4  onDeleteTime\cf6 \strokec6 ,\cf4 \strokec4  swimmer \cf6 \strokec6 \})\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  bestTimes \cf6 \strokec6 =\cf4 \strokec4  useMemo\cf6 \strokec6 (()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  best \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\};\cf4 \strokec4 \
    times\cf6 \strokec6 .\cf4 \strokec4 forEach\cf6 \strokec6 (\cf4 \strokec4 time \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf8 \strokec8 // Key now includes pool size to differentiate PBs between Short Course and Long Course\cf4 \strokec4 \
      \cf2 \strokec2 const\cf4 \strokec4  key \cf6 \strokec6 =\cf4 \strokec4  \cf7 \strokec7 `\cf6 \strokec6 $\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 distance\cf6 \strokec6 \}\cf7 \strokec7 -\cf6 \strokec6 $\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 style\cf6 \strokec6 \}\cf7 \strokec7 -\cf6 \strokec6 $\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 poolSize \cf6 \strokec6 ||\cf4 \strokec4  \cf7 \strokec7 '50m'\cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 ;\cf4 \strokec4 \
      \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 best\cf6 \strokec6 [\cf4 \strokec4 key\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 ||\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 totalSeconds \cf6 \strokec6 <\cf4 \strokec4  best\cf6 \strokec6 [\cf4 \strokec4 key\cf6 \strokec6 ].\cf4 \strokec4 totalSeconds\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        best\cf6 \strokec6 [\cf4 \strokec4 key\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  time\cf6 \strokec6 ;\cf4 \strokec4 \
      \cf6 \strokec6 \}\cf4 \strokec4 \
    \cf6 \strokec6 \});\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  best\cf6 \strokec6 ;\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 times\cf6 \strokec6 ]);\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  recentTimes \cf6 \strokec6 =\cf4 \strokec4  useMemo\cf6 \strokec6 (()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 [...\cf4 \strokec4 times\cf6 \strokec6 ]\cf4 \strokec4 \
      \cf6 \strokec6 .\cf4 \strokec4 sort\cf6 \strokec6 ((\cf4 \strokec4 a\cf6 \strokec6 ,\cf4 \strokec4  b\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 (\cf4 \strokec4 b\cf6 \strokec6 .\cf4 \strokec4 date\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 -\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 (\cf4 \strokec4 a\cf6 \strokec6 .\cf4 \strokec4 date\cf6 \strokec6 ))\cf4 \strokec4 \
      \cf6 \strokec6 .\cf4 \strokec4 slice\cf6 \strokec6 (\cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  \cf9 \strokec9 10\cf6 \strokec6 );\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 times\cf6 \strokec6 ]);\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  totalPoints \cf6 \strokec6 =\cf4 \strokec4  useMemo\cf6 \strokec6 (()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  times\cf6 \strokec6 .\cf4 \strokec4 reduce\cf6 \strokec6 ((\cf4 \strokec4 sum\cf6 \strokec6 ,\cf4 \strokec4  time\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  sum \cf6 \strokec6 +\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 points \cf6 \strokec6 ||\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ),\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 );\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 times\cf6 \strokec6 ]);\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  competitionStats \cf6 \strokec6 =\cf4 \strokec4  useMemo\cf6 \strokec6 (()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  stats \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\};\cf4 \strokec4 \
    times\cf6 \strokec6 .\cf4 \strokec4 forEach\cf6 \strokec6 (\cf4 \strokec4 time \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 stats\cf6 \strokec6 [\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 ])\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        stats\cf6 \strokec6 [\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
          name\cf6 \strokec6 :\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 ,\cf4 \strokec4 \
          location\cf6 \strokec6 :\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 competitionLocation\cf6 \strokec6 ,\cf4 \strokec4 \
          date\cf6 \strokec6 :\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 date\cf6 \strokec6 ,\cf4 \strokec4 \
          points\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
          events\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4 \
        \cf6 \strokec6 \};\cf4 \strokec4 \
      \cf6 \strokec6 \}\cf4 \strokec4 \
      stats\cf6 \strokec6 [\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 ].\cf4 \strokec4 points \cf6 \strokec6 +=\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 points \cf6 \strokec6 ||\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 );\cf4 \strokec4 \
      stats\cf6 \strokec6 [\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 ].\cf4 \strokec4 events \cf6 \strokec6 +=\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ;\cf4 \strokec4 \
      \cf8 \strokec8 // Keep the most recent date/location if multiple (though likely same)\cf4 \strokec4 \
      \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 (\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 date\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 >\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 (\cf4 \strokec4 stats\cf6 \strokec6 [\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 ].\cf4 \strokec4 date\cf6 \strokec6 ))\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        stats\cf6 \strokec6 [\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 ].\cf4 \strokec4 date \cf6 \strokec6 =\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 date\cf6 \strokec6 ;\cf4 \strokec4 \
        stats\cf6 \strokec6 [\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 ].\cf4 \strokec4 location \cf6 \strokec6 =\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 competitionLocation\cf6 \strokec6 ;\cf4 \strokec4 \
      \cf6 \strokec6 \}\cf4 \strokec4 \
    \cf6 \strokec6 \});\cf4 \strokec4 \
    \
    \cf2 \strokec2 return\cf4 \strokec4  \cf5 \strokec5 Object\cf6 \strokec6 .\cf4 \strokec4 values\cf6 \strokec6 (\cf4 \strokec4 stats\cf6 \strokec6 )\cf4 \strokec4 \
      \cf6 \strokec6 .\cf4 \strokec4 sort\cf6 \strokec6 ((\cf4 \strokec4 a\cf6 \strokec6 ,\cf4 \strokec4  b\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 (\cf4 \strokec4 b\cf6 \strokec6 .\cf4 \strokec4 date\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 -\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 (\cf4 \strokec4 a\cf6 \strokec6 .\cf4 \strokec4 date\cf6 \strokec6 ));\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 times\cf6 \strokec6 ]);\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  formatDate \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 dateString\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 (\cf4 \strokec4 dateString\cf6 \strokec6 ).\cf4 \strokec4 toLocaleDateString\cf6 \strokec6 (\cf7 \strokec7 'en-US'\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      month\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'short'\cf6 \strokec6 ,\cf4 \strokec4 \
      day\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'numeric'\cf6 \strokec6 ,\cf4 \strokec4 \
      year\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'numeric'\cf4 \strokec4 \
    \cf6 \strokec6 \});\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
\
  \cf8 \strokec8 // Swimmer Header Component\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 SwimmerHeader\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 ()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 swimmer\cf6 \strokec6 )\cf4 \strokec4  \cf2 \strokec2 return\cf4 \strokec4  \cf2 \strokec2 null\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "bg-white rounded-2xl shadow-lg p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-blue-100"\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-6"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 \{\cf4 \strokec4 swimmer\cf6 \strokec6 .\cf4 \strokec4 name\cf6 \strokec6 .\cf4 \strokec4 charAt\cf6 \strokec6 (\cf9 \strokec9 0\cf6 \strokec6 )\}\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 h2 className\cf6 \strokec6 =\cf7 \strokec7 "text-3xl font-bold text-gray-900"\cf6 \strokec6 >\{\cf4 \strokec4 swimmer\cf6 \strokec6 .\cf4 \strokec4 name\cf6 \strokec6 \}</\cf4 \strokec4 h2\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-2 text-gray-600 mt-1"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 MapPin\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-4 h-4"\cf4 \strokec4  />\
              \cf6 \strokec6 <\cf4 \strokec4 span\cf6 \strokec6 >\{\cf4 \strokec4 swimmer\cf6 \strokec6 .\cf4 \strokec4 location\cf6 \strokec6 \}</\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "text-center bg-blue-50 px-8 py-4 rounded-xl border border-blue-100"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-sm text-blue-600 uppercase font-bold tracking-wider mb-1"\cf6 \strokec6 >\cf5 \strokec5 Total\cf4 \strokec4  \cf5 \strokec5 Points\cf6 \strokec6 </\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-4xl font-bold text-blue-900"\cf6 \strokec6 >\{\cf4 \strokec4 totalPoints\cf6 \strokec6 \}</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 );\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
\
  \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 swimmer \cf6 \strokec6 &&\cf4 \strokec4  times\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\
        initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
        animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
        className\cf6 \strokec6 =\cf7 \strokec7 "text-center py-16"\cf4 \strokec4 \
      \cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf5 \strokec5 Trophy\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-16 h-16 text-gray-300 mx-auto mb-4"\cf4 \strokec4  />\
          \cf6 \strokec6 <\cf4 \strokec4 h3 className\cf6 \strokec6 =\cf7 \strokec7 "text-2xl font-bold text-gray-900 mb-2"\cf6 \strokec6 >\cf5 \strokec5 No\cf4 \strokec4  times logged yet\cf6 \strokec6 </\cf4 \strokec4 h3\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-600"\cf6 \strokec6 >\cf5 \strokec5 Start\cf4 \strokec4  tracking your swimming progress by logging your first race time\cf6 \strokec6 !</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 );\cf4 \strokec4 \
  \cf6 \strokec6 \}\cf4 \strokec4 \
\
  \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
    \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "space-y-8"\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 \{\cf4 \strokec4 swimmer \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  y\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 -\cf9 \strokec9 20\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4  animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4  y\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}>\cf4 \strokec4 \
          \cf6 \strokec6 <\cf5 \strokec5 SwimmerHeader\cf4 \strokec4  />\
        \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 )\}\cf4 \strokec4 \
\
      \cf6 \strokec6 \{\cf8 \strokec8 /* Personal Bests Section */\cf6 \strokec6 \}\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 section\
        initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  y\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 20\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
        animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4  y\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
        transition\cf6 \strokec6 =\{\{\cf4 \strokec4  delay\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.1\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
      \cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl shadow-xl p-6 text-white mb-6"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-3 mb-4"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf5 \strokec5 Award\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-8 h-8"\cf4 \strokec4  />\
            \cf6 \strokec6 <\cf4 \strokec4 h2 className\cf6 \strokec6 =\cf7 \strokec7 "text-2xl font-bold"\cf6 \strokec6 >\cf5 \strokec5 Personal\cf4 \strokec4  \cf5 \strokec5 Bests\cf6 \strokec6 </\cf4 \strokec4 h2\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 \{\cf5 \strokec5 Object\cf6 \strokec6 .\cf4 \strokec4 keys\cf6 \strokec6 (\cf4 \strokec4 bestTimes\cf6 \strokec6 ).\cf4 \strokec4 length \cf6 \strokec6 >\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
              \cf5 \strokec5 Object\cf6 \strokec6 .\cf4 \strokec4 entries\cf6 \strokec6 (\cf4 \strokec4 bestTimes\cf6 \strokec6 ).\cf4 \strokec4 map\cf6 \strokec6 (([\cf4 \strokec4 key\cf6 \strokec6 ,\cf4 \strokec4  time\cf6 \strokec6 ])\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\
                  key\cf6 \strokec6 =\{\cf4 \strokec4 key\cf6 \strokec6 \}\cf4 \strokec4 \
                  whileHover\cf6 \strokec6 =\{\{\cf4 \strokec4  scale\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1.02\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
                  className\cf6 \strokec6 =\cf7 \strokec7 "bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30"\cf4 \strokec4 \
                \cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-start justify-between mb-2"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "font-semibold text-sm"\cf6 \strokec6 >\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 distance\cf6 \strokec6 \}</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-xs opacity-90"\cf6 \strokec6 >\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 style\cf6 \strokec6 \}</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf5 \strokec5 Trophy\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-5 h-5 text-yellow-300"\cf4 \strokec4  />\
                  \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-3xl font-bold mb-1"\cf6 \strokec6 >\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 time\cf6 \strokec6 \}</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center justify-between mt-2 flex-wrap gap-2"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-xs opacity-75"\cf6 \strokec6 >\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 \}</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-2"\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 poolSize \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                           \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "text-[10px] font-bold bg-black/20 px-1.5 py-0.5 rounded text-white/90 uppercase tracking-wide"\cf6 \strokec6 >\cf4 \strokec4 \
                              \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 poolSize\cf6 \strokec6 \}\cf4 \strokec4 \
                           \cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 )\}\cf4 \strokec4 \
                        \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 finaPoints \cf6 \strokec6 >\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-1 bg-white/30 px-2 py-0.5 rounded-full"\cf4 \strokec4  title\cf6 \strokec6 =\cf7 \strokec7 "FINA Points"\cf6 \strokec6 >\cf4 \strokec4 \
                            \cf6 \strokec6 <\cf5 \strokec5 Gauge\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-3 h-3"\cf4 \strokec4  />\
                            \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "text-xs font-bold"\cf6 \strokec6 >\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 finaPoints\cf6 \strokec6 \}</\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 )\}\cf4 \strokec4 \
                    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-xs opacity-75 mt-1"\cf6 \strokec6 >\{\cf4 \strokec4 formatDate\cf6 \strokec6 (\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 date\cf6 \strokec6 )\}</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 ))\cf4 \strokec4 \
            \cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-white/80 col-span-full"\cf6 \strokec6 >\cf5 \strokec5 No\cf4 \strokec4  personal bests yet\cf6 \strokec6 </\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 )\}\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 section\cf6 \strokec6 >\cf4 \strokec4 \
\
      \cf6 \strokec6 \{\cf8 \strokec8 /* Competition Summary Section */\cf6 \strokec6 \}\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 section\
        initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  y\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 20\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
        animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4  y\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
        transition\cf6 \strokec6 =\{\{\cf4 \strokec4  delay\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.15\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
      \cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "bg-white rounded-2xl shadow-xl p-6"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-3 mb-6"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf5 \strokec5 Medal\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-6 h-6 text-blue-600"\cf4 \strokec4  />\
            \cf6 \strokec6 <\cf4 \strokec4 h2 className\cf6 \strokec6 =\cf7 \strokec7 "text-2xl font-bold text-gray-900"\cf6 \strokec6 >\cf5 \strokec5 Competition\cf4 \strokec4  \cf5 \strokec5 Performance\cf6 \strokec6 </\cf4 \strokec4 h2\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \
          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "grid grid-cols-1 md:grid-cols-2 gap-4"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 \{\cf4 \strokec4 competitionStats\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 ((\cf4 \strokec4 comp\cf6 \strokec6 ,\cf4 \strokec4  index\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 div key\cf6 \strokec6 =\{\cf7 \strokec7 `\cf6 \strokec6 $\{\cf4 \strokec4 comp\cf6 \strokec6 .\cf4 \strokec4 name\cf6 \strokec6 \}\cf7 \strokec7 -\cf6 \strokec6 $\{\cf4 \strokec4 index\cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "p-4 rounded-xl border-2 border-gray-100 hover:border-blue-200 transition-colors bg-gray-50"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex justify-between items-start mb-2"\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 h3 className\cf6 \strokec6 =\cf7 \strokec7 "font-bold text-gray-900"\cf6 \strokec6 >\{\cf4 \strokec4 comp\cf6 \strokec6 .\cf4 \strokec4 name\cf6 \strokec6 \}</\cf4 \strokec4 h3\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-full"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 \{\cf4 \strokec4 comp\cf6 \strokec6 .\cf4 \strokec4 points\cf6 \strokec6 \}\cf4 \strokec4  pts\
                  \cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 \{\cf4 \strokec4 comp\cf6 \strokec6 .\cf4 \strokec4 location \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-1.5 text-sm text-gray-600 mb-1"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf5 \strokec5 MapPin\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-3.5 h-3.5"\cf4 \strokec4  />\
                    \cf6 \strokec6 <\cf4 \strokec4 span\cf6 \strokec6 >\{\cf4 \strokec4 comp\cf6 \strokec6 .\cf4 \strokec4 location\cf6 \strokec6 \}</\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 )\}\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex justify-between items-end mt-2 text-xs text-gray-500"\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 span\cf6 \strokec6 >\{\cf4 \strokec4 formatDate\cf6 \strokec6 (\cf4 \strokec4 comp\cf6 \strokec6 .\cf4 \strokec4 date\cf6 \strokec6 )\}</\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 span\cf6 \strokec6 >\{\cf4 \strokec4 comp\cf6 \strokec6 .\cf4 \strokec4 events\cf6 \strokec6 \}\cf4 \strokec4  event\cf6 \strokec6 \{\cf4 \strokec4 comp\cf6 \strokec6 .\cf4 \strokec4 events \cf6 \strokec6 !==\cf4 \strokec4  \cf9 \strokec9 1\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 's'\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 \}</\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 ))\}\cf4 \strokec4 \
            \cf6 \strokec6 \{\cf4 \strokec4 competitionStats\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-500 col-span-full py-4 text-center"\cf6 \strokec6 >\cf5 \strokec5 No\cf4 \strokec4  competitions recorded yet\cf6 \strokec6 .</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 )\}\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 section\cf6 \strokec6 >\cf4 \strokec4 \
\
      \cf6 \strokec6 \{\cf8 \strokec8 /* Recent Times Section */\cf6 \strokec6 \}\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 section\
        initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  y\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 20\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
        animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4  y\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
        transition\cf6 \strokec6 =\{\{\cf4 \strokec4  delay\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.2\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
      \cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "bg-white rounded-2xl shadow-xl p-6"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-3 mb-6"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf5 \strokec5 Calendar\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-6 h-6 text-blue-600"\cf4 \strokec4  />\
            \cf6 \strokec6 <\cf4 \strokec4 h2 className\cf6 \strokec6 =\cf7 \strokec7 "text-2xl font-bold text-gray-900"\cf6 \strokec6 >\cf5 \strokec5 Recent\cf4 \strokec4  \cf5 \strokec5 Times\cf6 \strokec6 </\cf4 \strokec4 h2\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \
          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "space-y-3"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 \{\cf4 \strokec4 recentTimes\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 ((\cf4 \strokec4 time\cf6 \strokec6 ,\cf4 \strokec4  index\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
              \cf2 \strokec2 const\cf4 \strokec4  isBest \cf6 \strokec6 =\cf4 \strokec4  bestTimes\cf6 \strokec6 [\cf7 \strokec7 `\cf6 \strokec6 $\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 distance\cf6 \strokec6 \}\cf7 \strokec7 -\cf6 \strokec6 $\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 style\cf6 \strokec6 \}\cf7 \strokec7 -\cf6 \strokec6 $\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 poolSize \cf6 \strokec6 ||\cf4 \strokec4  \cf7 \strokec7 '50m'\cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 ]?.\cf4 \strokec4 id \cf6 \strokec6 ===\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 id\cf6 \strokec6 ;\cf4 \strokec4 \
              \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\
                  key\cf6 \strokec6 =\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 id\cf6 \strokec6 \}\cf4 \strokec4 \
                  initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  x\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 -\cf9 \strokec9 20\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
                  animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4  x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
                  transition\cf6 \strokec6 =\{\{\cf4 \strokec4  delay\cf6 \strokec6 :\cf4 \strokec4  index \cf6 \strokec6 *\cf4 \strokec4  \cf9 \strokec9 0.05\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
                  className\cf6 \strokec6 =\{\cf7 \strokec7 `p-4 rounded-xl border-2 transition-all \cf6 \strokec6 $\{\cf4 \strokec4 \
                    isBest \
                      \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'bg-yellow-50 border-yellow-300'\cf4 \strokec4  \
                      \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'bg-gray-50 border-gray-200 hover:border-blue-300'\cf4 \strokec4 \
                  \cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}\cf4 \strokec4 \
                \cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center justify-between"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex-1"\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-2 mb-1"\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "font-bold text-gray-900 text-lg"\cf6 \strokec6 >\cf4 \strokec4 \
                          \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 distance\cf6 \strokec6 \}\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 style\cf6 \strokec6 \}\cf4 \strokec4 \
                        \cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 \{\cf4 \strokec4 isBest \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                          \cf6 \strokec6 <\cf5 \strokec5 Trophy\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-4 h-4 text-yellow-600"\cf4 \strokec4  />\
                        \cf6 \strokec6 )\}\cf4 \strokec4 \
                        \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 poolSize \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                           \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded flex items-center gap-1"\cf6 \strokec6 >\cf4 \strokec4 \
                              \cf6 \strokec6 <\cf5 \strokec5 Waves\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-3 h-3"\cf4 \strokec4  />\
                              \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 poolSize\cf6 \strokec6 \}\cf4 \strokec4 \
                           \cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 )\}\cf4 \strokec4 \
                      \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-baseline gap-4"\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-2xl font-bold text-blue-600 mb-1"\cf6 \strokec6 >\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 time\cf6 \strokec6 \}</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 placement \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                           \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "text-sm font-semibold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full"\cf6 \strokec6 >\cf4 \strokec4 \
                             \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 placement\cf6 \strokec6 \}\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 placement \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 1\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'st'\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 placement \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 2\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'nd'\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 placement \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 3\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'rd'\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'th'\cf6 \strokec6 \}\cf4 \strokec4  \cf5 \strokec5 Place\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 points\cf6 \strokec6 \}\cf4 \strokec4  pts\cf6 \strokec6 )\cf4 \strokec4 \
                           \cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 )\}\cf4 \strokec4 \
                      \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-gray-600"\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 <\cf4 \strokec4 span\cf6 \strokec6 >\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 \}</\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 competitionLocation \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                          \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-1 text-gray-500"\cf6 \strokec6 >\cf4 \strokec4 \
                            \cf6 \strokec6 <\cf5 \strokec5 MapPin\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-3 h-3"\cf4 \strokec4  />\
                            \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 competitionLocation\cf6 \strokec6 \}\cf4 \strokec4 \
                          \cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 )\}\cf4 \strokec4 \
                      \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-xs text-gray-500 mt-1"\cf6 \strokec6 >\{\cf4 \strokec4 formatDate\cf6 \strokec6 (\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 date\cf6 \strokec6 )\}</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                    \
                    \cf6 \strokec6 <\cf5 \strokec5 AlertDialog\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf5 \strokec5 AlertDialogTrigger\cf4 \strokec4  asChild\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 <\cf5 \strokec5 Button\cf4 \strokec4 \
                          variant\cf6 \strokec6 =\cf7 \strokec7 "ghost"\cf4 \strokec4 \
                          size\cf6 \strokec6 =\cf7 \strokec7 "sm"\cf4 \strokec4 \
                          className\cf6 \strokec6 =\cf7 \strokec7 "text-red-600 hover:text-red-700 hover:bg-red-50"\cf4 \strokec4 \
                        \cf6 \strokec6 >\cf4 \strokec4 \
                          \cf6 \strokec6 <\cf5 \strokec5 Trash2\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-4 h-4"\cf4 \strokec4  />\
                        \cf6 \strokec6 </\cf5 \strokec5 Button\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 </\cf5 \strokec5 AlertDialogTrigger\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf5 \strokec5 AlertDialogContent\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 <\cf5 \strokec5 AlertDialogHeader\cf6 \strokec6 >\cf4 \strokec4 \
                          \cf6 \strokec6 <\cf5 \strokec5 AlertDialogTitle\cf6 \strokec6 >\cf5 \strokec5 Delete\cf4 \strokec4  \cf2 \strokec2 this\cf4 \strokec4  time?</\cf5 \strokec5 AlertDialogTitle\cf6 \strokec6 >\cf4 \strokec4 \
                          \cf6 \strokec6 <\cf5 \strokec5 AlertDialogDescription\cf6 \strokec6 >\cf4 \strokec4 \
                            \cf5 \strokec5 This\cf4 \strokec4  will permanently \cf2 \strokec2 delete\cf4 \strokec4  the time \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 time\cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 for\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 distance\cf6 \strokec6 \}\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 style\cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 \}.\cf4 \strokec4 \
                          \cf6 \strokec6 </\cf5 \strokec5 AlertDialogDescription\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 </\cf5 \strokec5 AlertDialogHeader\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 <\cf5 \strokec5 AlertDialogFooter\cf6 \strokec6 >\cf4 \strokec4 \
                          \cf6 \strokec6 <\cf5 \strokec5 AlertDialogCancel\cf6 \strokec6 >\cf5 \strokec5 Cancel\cf6 \strokec6 </\cf5 \strokec5 AlertDialogCancel\cf6 \strokec6 >\cf4 \strokec4 \
                          \cf6 \strokec6 <\cf5 \strokec5 AlertDialogAction\cf4 \strokec4 \
                            onClick\cf6 \strokec6 =\{()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  onDeleteTime\cf6 \strokec6 (\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 id\cf6 \strokec6 )\}\cf4 \strokec4 \
                            className\cf6 \strokec6 =\cf7 \strokec7 "bg-red-600 hover:bg-red-700"\cf4 \strokec4 \
                          \cf6 \strokec6 >\cf4 \strokec4 \
                            \cf5 \strokec5 Delete\cf4 \strokec4 \
                          \cf6 \strokec6 </\cf5 \strokec5 AlertDialogAction\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 </\cf5 \strokec5 AlertDialogFooter\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 </\cf5 \strokec5 AlertDialogContent\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 </\cf5 \strokec5 AlertDialog\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 );\cf4 \strokec4 \
            \cf6 \strokec6 \})\}\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 section\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
  \cf6 \strokec6 );\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf6 \strokec6 \};\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 export\cf4 \strokec4  \cf2 \strokec2 default\cf4 \strokec4  \cf5 \strokec5 Dashboard\cf6 \strokec6 ;\cf10 \cb1 \strokec10 \
}
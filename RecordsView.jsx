{\rtf1\ansi\ansicpg1252\cocoartf2580
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red71\green137\blue205;\red255\green255\blue255;\red202\green202\blue202;
\red54\green192\blue160;\red212\green212\blue212;\red194\green126\blue101;\red79\green122\blue61;\red167\green197\blue151;
\red238\green46\blue55;}
{\*\expandedcolortbl;;\cssrgb\c33936\c61427\c84130;\cssrgb\c100000\c100000\c100000;\cssrgb\c83229\c83229\c83125;
\cssrgb\c23956\c78894\c69047;\cssrgb\c86370\c86370\c86262;\cssrgb\c80778\c56830\c46925;\cssrgb\c37609\c54466\c30476;\cssrgb\c71008\c80807\c65805;
\cssrgb\c95677\c27779\c27659;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\sl420\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 React\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  useMemo\cf6 \strokec6 ,\cf4 \strokec4  useState \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'react'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  motion\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 AnimatePresence\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'framer-motion'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf5 \strokec5 Trophy\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Filter\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 User\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Waves\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'lucide-react'\cf6 \strokec6 ;\cf4 \strokec4 \
\
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 DISTANCES\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 \
  \cf7 \strokec7 '50m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '100m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '200m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '400m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '500m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '800m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '1500m'\cf6 \strokec6 ,\cf4 \strokec4  \
  \cf7 \strokec7 '1km'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '1.5km'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '2km'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '3km'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '5km'\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf6 \strokec6 ];\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 STYLES\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 'Freestyle'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Breaststroke'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Butterfly'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Backstroke'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Medley'\cf6 \strokec6 ];\cf4 \strokec4 \
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 POOL_SIZES\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 '25m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '50m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Open Water'\cf6 \strokec6 ];\cf4 \strokec4 \
\
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 RecordsView\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4  times\cf6 \strokec6 ,\cf4 \strokec4  swimmers \cf6 \strokec6 \})\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 selectedDistance\cf6 \strokec6 ,\cf4 \strokec4  setSelectedDistance\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf7 \strokec7 'all'\cf6 \strokec6 );\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 selectedStyle\cf6 \strokec6 ,\cf4 \strokec4  setSelectedStyle\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf7 \strokec7 'all'\cf6 \strokec6 );\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 selectedPoolSize\cf6 \strokec6 ,\cf4 \strokec4  setSelectedPoolSize\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf7 \strokec7 'all'\cf6 \strokec6 );\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  filteredTimes \cf6 \strokec6 =\cf4 \strokec4  useMemo\cf6 \strokec6 (()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 let\cf4 \strokec4  filtered \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [...\cf4 \strokec4 times\cf6 \strokec6 ];\cf4 \strokec4 \
    \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 selectedDistance \cf6 \strokec6 !==\cf4 \strokec4  \cf7 \strokec7 'all'\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      filtered \cf6 \strokec6 =\cf4 \strokec4  filtered\cf6 \strokec6 .\cf4 \strokec4 filter\cf6 \strokec6 (\cf4 \strokec4 time \cf6 \strokec6 =>\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 distance \cf6 \strokec6 ===\cf4 \strokec4  selectedDistance\cf6 \strokec6 );\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
    \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 selectedStyle \cf6 \strokec6 !==\cf4 \strokec4  \cf7 \strokec7 'all'\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      filtered \cf6 \strokec6 =\cf4 \strokec4  filtered\cf6 \strokec6 .\cf4 \strokec4 filter\cf6 \strokec6 (\cf4 \strokec4 time \cf6 \strokec6 =>\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 style \cf6 \strokec6 ===\cf4 \strokec4  selectedStyle\cf6 \strokec6 );\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
\
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 selectedPoolSize \cf6 \strokec6 !==\cf4 \strokec4  \cf7 \strokec7 'all'\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
       filtered \cf6 \strokec6 =\cf4 \strokec4  filtered\cf6 \strokec6 .\cf4 \strokec4 filter\cf6 \strokec6 (\cf4 \strokec4 time \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 poolSize \cf6 \strokec6 ||\cf4 \strokec4  \cf7 \strokec7 '50m'\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 ===\cf4 \strokec4  selectedPoolSize\cf6 \strokec6 );\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
    \
    \cf2 \strokec2 return\cf4 \strokec4  filtered\cf6 \strokec6 .\cf4 \strokec4 sort\cf6 \strokec6 ((\cf4 \strokec4 a\cf6 \strokec6 ,\cf4 \strokec4  b\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  a\cf6 \strokec6 .\cf4 \strokec4 totalSeconds \cf6 \strokec6 -\cf4 \strokec4  b\cf6 \strokec6 .\cf4 \strokec4 totalSeconds\cf6 \strokec6 );\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 times\cf6 \strokec6 ,\cf4 \strokec4  selectedDistance\cf6 \strokec6 ,\cf4 \strokec4  selectedStyle\cf6 \strokec6 ,\cf4 \strokec4  selectedPoolSize\cf6 \strokec6 ]);\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  groupedRecords \cf6 \strokec6 =\cf4 \strokec4  useMemo\cf6 \strokec6 (()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  grouped \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\};\cf4 \strokec4 \
    \
    filteredTimes\cf6 \strokec6 .\cf4 \strokec4 forEach\cf6 \strokec6 (\cf4 \strokec4 time \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf8 \strokec8 // Group now includes pool size\cf4 \strokec4 \
      \cf2 \strokec2 const\cf4 \strokec4  key \cf6 \strokec6 =\cf4 \strokec4  \cf7 \strokec7 `\cf6 \strokec6 $\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 distance\cf6 \strokec6 \}\cf7 \strokec7 -\cf6 \strokec6 $\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 style\cf6 \strokec6 \}\cf7 \strokec7 -\cf6 \strokec6 $\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 poolSize \cf6 \strokec6 ||\cf4 \strokec4  \cf7 \strokec7 '50m'\cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 ;\cf4 \strokec4 \
      \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 grouped\cf6 \strokec6 [\cf4 \strokec4 key\cf6 \strokec6 ])\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        grouped\cf6 \strokec6 [\cf4 \strokec4 key\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
          distance\cf6 \strokec6 :\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 distance\cf6 \strokec6 ,\cf4 \strokec4 \
          style\cf6 \strokec6 :\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 style\cf6 \strokec6 ,\cf4 \strokec4 \
          poolSize\cf6 \strokec6 :\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 poolSize \cf6 \strokec6 ||\cf4 \strokec4  \cf7 \strokec7 '50m'\cf6 \strokec6 ,\cf4 \strokec4 \
          times\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 []\cf4 \strokec4 \
        \cf6 \strokec6 \};\cf4 \strokec4 \
      \cf6 \strokec6 \}\cf4 \strokec4 \
      grouped\cf6 \strokec6 [\cf4 \strokec4 key\cf6 \strokec6 ].\cf4 \strokec4 times\cf6 \strokec6 .\cf4 \strokec4 push\cf6 \strokec6 (\cf4 \strokec4 time\cf6 \strokec6 );\cf4 \strokec4 \
    \cf6 \strokec6 \});\cf4 \strokec4 \
    \
    \cf5 \strokec5 Object\cf6 \strokec6 .\cf4 \strokec4 keys\cf6 \strokec6 (\cf4 \strokec4 grouped\cf6 \strokec6 ).\cf4 \strokec4 forEach\cf6 \strokec6 (\cf4 \strokec4 key \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      grouped\cf6 \strokec6 [\cf4 \strokec4 key\cf6 \strokec6 ].\cf4 \strokec4 times\cf6 \strokec6 .\cf4 \strokec4 sort\cf6 \strokec6 ((\cf4 \strokec4 a\cf6 \strokec6 ,\cf4 \strokec4  b\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  a\cf6 \strokec6 .\cf4 \strokec4 totalSeconds \cf6 \strokec6 -\cf4 \strokec4  b\cf6 \strokec6 .\cf4 \strokec4 totalSeconds\cf6 \strokec6 );\cf4 \strokec4 \
    \cf6 \strokec6 \});\cf4 \strokec4 \
    \
    \cf2 \strokec2 return\cf4 \strokec4  grouped\cf6 \strokec6 ;\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 filteredTimes\cf6 \strokec6 ]);\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  getSwimmerName \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 id\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  swimmer \cf6 \strokec6 =\cf4 \strokec4  swimmers\cf6 \strokec6 .\cf4 \strokec4 find\cf6 \strokec6 (\cf4 \strokec4 s \cf6 \strokec6 =>\cf4 \strokec4  s\cf6 \strokec6 .\cf4 \strokec4 id \cf6 \strokec6 ===\cf4 \strokec4  id\cf6 \strokec6 );\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  swimmer \cf6 \strokec6 ?\cf4 \strokec4  swimmer\cf6 \strokec6 .\cf4 \strokec4 name \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'Unknown Swimmer'\cf6 \strokec6 ;\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  formatDate \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 dateString\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 (\cf4 \strokec4 dateString\cf6 \strokec6 ).\cf4 \strokec4 toLocaleDateString\cf6 \strokec6 (\cf7 \strokec7 'en-US'\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      month\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'short'\cf6 \strokec6 ,\cf4 \strokec4 \
      day\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'numeric'\cf6 \strokec6 ,\cf4 \strokec4 \
      year\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'numeric'\cf4 \strokec4 \
    \cf6 \strokec6 \});\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
\
  \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
    \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "space-y-6"\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\
        initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  y\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 -\cf9 \strokec9 10\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
        animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4  y\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
        className\cf6 \strokec6 =\cf7 \strokec7 "bg-white rounded-2xl shadow-lg p-6"\cf4 \strokec4 \
      \cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-3 mb-6"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf5 \strokec5 Filter\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-6 h-6 text-blue-600"\cf4 \strokec4  />\
          \cf6 \strokec6 <\cf4 \strokec4 h2 className\cf6 \strokec6 =\cf7 \strokec7 "text-xl font-bold text-gray-900"\cf6 \strokec6 >\cf5 \strokec5 Filter\cf4 \strokec4  \cf5 \strokec5 Records\cf6 \strokec6 </\cf4 \strokec4 h2\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
        \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "grid grid-cols-1 md:grid-cols-3 gap-4"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 label className\cf6 \strokec6 =\cf7 \strokec7 "block text-sm font-semibold text-gray-700 mb-2"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf5 \strokec5 Distance\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 label\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 select\
              value\cf6 \strokec6 =\{\cf4 \strokec4 selectedDistance\cf6 \strokec6 \}\cf4 \strokec4 \
              onChange\cf6 \strokec6 =\{(\cf4 \strokec4 e\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  setSelectedDistance\cf6 \strokec6 (\cf4 \strokec4 e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\cf6 \strokec6 )\}\cf4 \strokec4 \
              className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white text-gray-900"\cf4 \strokec4 \
            \cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 option value\cf6 \strokec6 =\cf7 \strokec7 "all"\cf6 \strokec6 >\cf5 \strokec5 All\cf4 \strokec4  \cf5 \strokec5 Distances\cf6 \strokec6 </\cf4 \strokec4 option\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 \{\cf5 \strokec5 DISTANCES\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 (\cf4 \strokec4 distance \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 option key\cf6 \strokec6 =\{\cf4 \strokec4 distance\cf6 \strokec6 \}\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 distance\cf6 \strokec6 \}>\{\cf4 \strokec4 distance\cf6 \strokec6 \}</\cf4 \strokec4 option\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 ))\}\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 select\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \
          \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 label className\cf6 \strokec6 =\cf7 \strokec7 "block text-sm font-semibold text-gray-700 mb-2"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf5 \strokec5 Style\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 label\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 select\
              value\cf6 \strokec6 =\{\cf4 \strokec4 selectedStyle\cf6 \strokec6 \}\cf4 \strokec4 \
              onChange\cf6 \strokec6 =\{(\cf4 \strokec4 e\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  setSelectedStyle\cf6 \strokec6 (\cf4 \strokec4 e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\cf6 \strokec6 )\}\cf4 \strokec4 \
              className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white text-gray-900"\cf4 \strokec4 \
            \cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 option value\cf6 \strokec6 =\cf7 \strokec7 "all"\cf6 \strokec6 >\cf5 \strokec5 All\cf4 \strokec4  \cf5 \strokec5 Styles\cf6 \strokec6 </\cf4 \strokec4 option\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 \{\cf5 \strokec5 STYLES\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 (\cf4 \strokec4 style \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 option key\cf6 \strokec6 =\{\cf4 \strokec4 style\cf6 \strokec6 \}\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 style\cf6 \strokec6 \}>\{\cf4 \strokec4 style\cf6 \strokec6 \}</\cf4 \strokec4 option\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 ))\}\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 select\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\
          \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
             \cf6 \strokec6 <\cf4 \strokec4 label className\cf6 \strokec6 =\cf7 \strokec7 "block text-sm font-semibold text-gray-700 mb-2"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf5 \strokec5 Pool\cf4 \strokec4  \cf5 \strokec5 Size\cf4 \strokec4 \
             \cf6 \strokec6 </\cf4 \strokec4 label\cf6 \strokec6 >\cf4 \strokec4 \
             \cf6 \strokec6 <\cf4 \strokec4 select\
                value\cf6 \strokec6 =\{\cf4 \strokec4 selectedPoolSize\cf6 \strokec6 \}\cf4 \strokec4 \
                onChange\cf6 \strokec6 =\{(\cf4 \strokec4 e\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  setSelectedPoolSize\cf6 \strokec6 (\cf4 \strokec4 e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\cf6 \strokec6 )\}\cf4 \strokec4 \
                className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white text-gray-900"\cf4 \strokec4 \
             \cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 option value\cf6 \strokec6 =\cf7 \strokec7 "all"\cf6 \strokec6 >\cf5 \strokec5 All\cf4 \strokec4  \cf5 \strokec5 Pool\cf4 \strokec4  \cf5 \strokec5 Sizes\cf6 \strokec6 </\cf4 \strokec4 option\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 \{\cf5 \strokec5 POOL_SIZES\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 (\cf4 \strokec4 size \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                   \cf6 \strokec6 <\cf4 \strokec4 option key\cf6 \strokec6 =\{\cf4 \strokec4 size\cf6 \strokec6 \}\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 size\cf6 \strokec6 \}>\{\cf4 \strokec4 size\cf6 \strokec6 \}</\cf4 \strokec4 option\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 ))\}\cf4 \strokec4 \
             \cf6 \strokec6 </\cf4 \strokec4 select\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\
      \cf6 \strokec6 <\cf5 \strokec5 AnimatePresence\cf4 \strokec4  mode\cf6 \strokec6 =\cf7 \strokec7 "wait"\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 \{\cf5 \strokec5 Object\cf6 \strokec6 .\cf4 \strokec4 keys\cf6 \strokec6 (\cf4 \strokec4 groupedRecords\cf6 \strokec6 ).\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\
            key\cf6 \strokec6 =\cf7 \strokec7 "empty"\cf4 \strokec4 \
            initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
            animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
            exit\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
            className\cf6 \strokec6 =\cf7 \strokec7 "bg-white rounded-2xl shadow-lg p-12 text-center"\cf4 \strokec4 \
          \cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf5 \strokec5 Trophy\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-16 h-16 text-gray-300 mx-auto mb-4"\cf4 \strokec4  />\
            \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-600 text-lg"\cf6 \strokec6 >\cf5 \strokec5 No\cf4 \strokec4  records found \cf2 \strokec2 for\cf4 \strokec4  the selected filters\cf6 \strokec6 </\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\
            key\cf6 \strokec6 =\cf7 \strokec7 "records"\cf4 \strokec4 \
            initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
            animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
            exit\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
            className\cf6 \strokec6 =\cf7 \strokec7 "space-y-6"\cf4 \strokec4 \
          \cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 \{\cf5 \strokec5 Object\cf6 \strokec6 .\cf4 \strokec4 entries\cf6 \strokec6 (\cf4 \strokec4 groupedRecords\cf6 \strokec6 ).\cf4 \strokec4 map\cf6 \strokec6 (([\cf4 \strokec4 key\cf6 \strokec6 ,\cf4 \strokec4  record\cf6 \strokec6 ],\cf4 \strokec4  index\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\
                key\cf6 \strokec6 =\{\cf4 \strokec4 key\cf6 \strokec6 \}\cf4 \strokec4 \
                initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  y\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 20\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
                animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4  y\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
                transition\cf6 \strokec6 =\{\{\cf4 \strokec4  delay\cf6 \strokec6 :\cf4 \strokec4  index \cf6 \strokec6 *\cf4 \strokec4  \cf9 \strokec9 0.1\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
                className\cf6 \strokec6 =\cf7 \strokec7 "bg-white rounded-2xl shadow-lg overflow-hidden"\cf4 \strokec4 \
              \cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "bg-gradient-to-r from-blue-600 to-cyan-600 p-4 text-white"\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center justify-between"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf4 \strokec4 h3 className\cf6 \strokec6 =\cf7 \strokec7 "text-2xl font-bold"\cf6 \strokec6 >\{\cf4 \strokec4 record\cf6 \strokec6 .\cf4 \strokec4 distance\cf6 \strokec6 \}</\cf4 \strokec4 h3\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-3 text-blue-100"\cf6 \strokec6 >\cf4 \strokec4 \
                         \cf6 \strokec6 <\cf4 \strokec4 span\cf6 \strokec6 >\{\cf4 \strokec4 record\cf6 \strokec6 .\cf4 \strokec4 style\cf6 \strokec6 \}</\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                         \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "w-1.5 h-1.5 rounded-full bg-blue-300"\cf4 \strokec4 ></span\cf6 \strokec6 >\cf4 \strokec4 \
                         \cf6 \strokec6 <\cf4 \strokec4 span\cf6 \strokec6 >\{\cf4 \strokec4 record\cf6 \strokec6 .\cf4 \strokec4 poolSize\cf6 \strokec6 \}</\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf5 \strokec5 Trophy\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-8 h-8 text-yellow-300"\cf4 \strokec4  />\
                  \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \
                \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "p-6"\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "space-y-3"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 \{\cf4 \strokec4 record\cf6 \strokec6 .\cf4 \strokec4 times\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 ((\cf4 \strokec4 time\cf6 \strokec6 ,\cf4 \strokec4  timeIndex\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\
                        key\cf6 \strokec6 =\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 id\cf6 \strokec6 \}\cf4 \strokec4 \
                        initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  x\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 -\cf9 \strokec9 10\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
                        animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4  x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
                        transition\cf6 \strokec6 =\{\{\cf4 \strokec4  delay\cf6 \strokec6 :\cf4 \strokec4  timeIndex \cf6 \strokec6 *\cf4 \strokec4  \cf9 \strokec9 0.05\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
                        className\cf6 \strokec6 =\{\cf7 \strokec7 `flex items-center justify-between p-4 rounded-xl \cf6 \strokec6 $\{\cf4 \strokec4 \
                          timeIndex \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \
                            \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'bg-yellow-50 border-2 border-yellow-300'\cf4 \strokec4  \
                            \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'bg-gray-50 border-2 border-gray-200'\cf4 \strokec4 \
                        \cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}\cf4 \strokec4 \
                      \cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-4"\cf6 \strokec6 >\cf4 \strokec4 \
                          \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\{\cf7 \strokec7 `text-2xl font-bold \cf6 \strokec6 $\{\cf4 \strokec4 \
                            timeIndex \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  \cf7 \strokec7 'text-yellow-600'\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'text-gray-400'\cf4 \strokec4 \
                          \cf6 \strokec6 \}\cf7 \strokec7 `\cf6 \strokec6 \}>\cf4 \strokec4 \
                            \cf10 \strokec10 #\cf6 \strokec6 \{\cf4 \strokec4 timeIndex \cf6 \strokec6 +\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 \}\cf4 \strokec4 \
                          \cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                          \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                            \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-2 mb-1"\cf6 \strokec6 >\cf4 \strokec4 \
                               \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-3xl font-bold text-blue-600"\cf6 \strokec6 >\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 time\cf6 \strokec6 \}</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
                               \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-1 text-sm bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full"\cf6 \strokec6 >\cf4 \strokec4 \
                                  \cf6 \strokec6 <\cf5 \strokec5 User\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-3 h-3"\cf4 \strokec4  />\
                                  \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "font-semibold"\cf6 \strokec6 >\{\cf4 \strokec4 getSwimmerName\cf6 \strokec6 (\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 swimmerId\cf6 \strokec6 )\}</\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                               \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                            \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-sm text-gray-600"\cf6 \strokec6 >\{\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 \}</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
                            \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-xs text-gray-500"\cf6 \strokec6 >\{\cf4 \strokec4 formatDate\cf6 \strokec6 (\cf4 \strokec4 time\cf6 \strokec6 .\cf4 \strokec4 date\cf6 \strokec6 )\}</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
                          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 \{\cf4 \strokec4 timeIndex \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 &&\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
                          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex flex-col items-center"\cf6 \strokec6 >\cf4 \strokec4 \
                            \cf6 \strokec6 <\cf5 \strokec5 Trophy\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-6 h-6 text-yellow-600 mb-1"\cf4 \strokec4  />\
                            \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "text-xs font-semibold text-yellow-600"\cf6 \strokec6 >\cf5 \strokec5 BEST\cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
                          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 )\}\cf4 \strokec4 \
                      \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 ))\}\cf4 \strokec4 \
                  \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 ))\}\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 )\}\cf4 \strokec4 \
      \cf6 \strokec6 </\cf5 \strokec5 AnimatePresence\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
  \cf6 \strokec6 );\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf6 \strokec6 \};\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 export\cf4 \strokec4  \cf2 \strokec2 default\cf4 \strokec4  \cf5 \strokec5 RecordsView\cf6 \strokec6 ;\cf4 \strokec4 \
}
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
\outl0\strokewidth0 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 React\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  useState \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'react'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  motion\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 AnimatePresence\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'framer-motion'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf5 \strokec5 User\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 MapPin\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Plus\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 ChevronRight\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 ArrowLeft\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'lucide-react'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf5 \strokec5 Button\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/ui/button'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf5 \strokec5 Label\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/ui/label'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 Dashboard\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/Dashboard'\cf6 \strokec6 ;\cf4 \strokec4 \
\
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 SwimmerProfiles\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4  swimmers\cf6 \strokec6 ,\cf4 \strokec4  times\cf6 \strokec6 ,\cf4 \strokec4  onAddSwimmer\cf6 \strokec6 ,\cf4 \strokec4  onDeleteTime \cf6 \strokec6 \})\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 selectedSwimmerId\cf6 \strokec6 ,\cf4 \strokec4  setSelectedSwimmerId\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf2 \strokec2 null\cf6 \strokec6 );\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 isAdding\cf6 \strokec6 ,\cf4 \strokec4  setIsAdding\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf2 \strokec2 false\cf6 \strokec6 );\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 newSwimmer\cf6 \strokec6 ,\cf4 \strokec4  setNewSwimmer\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\{\cf4 \strokec4  name\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4  location\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf4 \strokec4  \cf6 \strokec6 \});\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  handleSubmit \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 e\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    e\cf6 \strokec6 .\cf4 \strokec4 preventDefault\cf6 \strokec6 ();\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 newSwimmer\cf6 \strokec6 .\cf4 \strokec4 name \cf6 \strokec6 &&\cf4 \strokec4  newSwimmer\cf6 \strokec6 .\cf4 \strokec4 location\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      onAddSwimmer\cf6 \strokec6 (\cf4 \strokec4 newSwimmer\cf6 \strokec6 );\cf4 \strokec4 \
      setNewSwimmer\cf6 \strokec6 (\{\cf4 \strokec4  name\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4  location\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf4 \strokec4  \cf6 \strokec6 \});\cf4 \strokec4 \
      setIsAdding\cf6 \strokec6 (\cf2 \strokec2 false\cf6 \strokec6 );\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
\
  \cf2 \strokec2 const\cf4 \strokec4  selectedSwimmer \cf6 \strokec6 =\cf4 \strokec4  swimmers\cf6 \strokec6 .\cf4 \strokec4 find\cf6 \strokec6 (\cf4 \strokec4 s \cf6 \strokec6 =>\cf4 \strokec4  s\cf6 \strokec6 .\cf4 \strokec4 id \cf6 \strokec6 ===\cf4 \strokec4  selectedSwimmerId\cf6 \strokec6 );\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  swimmerTimes \cf6 \strokec6 =\cf4 \strokec4  selectedSwimmerId \cf6 \strokec6 ?\cf4 \strokec4  times\cf6 \strokec6 .\cf4 \strokec4 filter\cf6 \strokec6 (\cf4 \strokec4 t \cf6 \strokec6 =>\cf4 \strokec4  t\cf6 \strokec6 .\cf4 \strokec4 swimmerId \cf6 \strokec6 ===\cf4 \strokec4  selectedSwimmerId\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [];\cf4 \strokec4 \
\
  \cf8 \strokec8 // Individual Swimmer View\cf4 \strokec4 \
  \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 selectedSwimmer\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\
        initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 20\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
        animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4  x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
        exit\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  x\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 -\cf9 \strokec9 20\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
      \cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf5 \strokec5 Button\cf4 \strokec4 \
          variant\cf6 \strokec6 =\cf7 \strokec7 "ghost"\cf4 \strokec4 \
          onClick\cf6 \strokec6 =\{()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  setSelectedSwimmerId\cf6 \strokec6 (\cf2 \strokec2 null\cf6 \strokec6 )\}\cf4 \strokec4 \
          className\cf6 \strokec6 =\cf7 \strokec7 "mb-4 text-gray-600 hover:text-blue-600 pl-0"\cf4 \strokec4 \
        \cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf5 \strokec5 ArrowLeft\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-4 h-4 mr-2"\cf4 \strokec4  />\
          \cf5 \strokec5 Back\cf4 \strokec4  to \cf5 \strokec5 All\cf4 \strokec4  \cf5 \strokec5 Profiles\cf4 \strokec4 \
        \cf6 \strokec6 </\cf5 \strokec5 Button\cf6 \strokec6 >\cf4 \strokec4 \
        \
        \cf6 \strokec6 <\cf5 \strokec5 Dashboard\cf4 \strokec4  \
          times\cf6 \strokec6 =\{\cf4 \strokec4 swimmerTimes\cf6 \strokec6 \}\cf4 \strokec4  \
          onDeleteTime\cf6 \strokec6 =\{\cf4 \strokec4 onDeleteTime\cf6 \strokec6 \}\cf4 \strokec4 \
          swimmer\cf6 \strokec6 =\{\cf4 \strokec4 selectedSwimmer\cf6 \strokec6 \}\cf4 \strokec4  \
        />\
      \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 );\cf4 \strokec4 \
  \cf6 \strokec6 \}\cf4 \strokec4 \
\
  \cf8 \strokec8 // List View\cf4 \strokec4 \
  \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
    \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "space-y-6"\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 \{!\cf4 \strokec4 isAdding \cf6 \strokec6 ?\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\
          initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
          animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
          className\cf6 \strokec6 =\cf7 \strokec7 "grid gap-4"\cf4 \strokec4 \
        \cf6 \strokec6 >\cf4 \strokec4 \
           \cf6 \strokec6 <\cf4 \strokec4 button\
            onClick\cf6 \strokec6 =\{()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  setIsAdding\cf6 \strokec6 (\cf2 \strokec2 true\cf6 \strokec6 )\}\cf4 \strokec4 \
            className\cf6 \strokec6 =\cf7 \strokec7 "w-full py-4 border-2 border-dashed border-blue-200 rounded-xl text-blue-600 hover:bg-blue-50 hover:border-blue-400 transition-all flex items-center justify-center gap-2 font-semibold"\cf4 \strokec4 \
          \cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf5 \strokec5 Plus\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-5 h-5"\cf4 \strokec4  />\
            \cf5 \strokec5 Add\cf4 \strokec4  \cf5 \strokec5 New\cf4 \strokec4  \cf5 \strokec5 Swimmer\cf4 \strokec4  \cf5 \strokec5 Profile\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 button\cf6 \strokec6 >\cf4 \strokec4 \
\
          \cf6 \strokec6 \{\cf4 \strokec4 swimmers\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 ((\cf4 \strokec4 swimmer\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
            \cf2 \strokec2 const\cf4 \strokec4  swimmerPoints \cf6 \strokec6 =\cf4 \strokec4  times\
              \cf6 \strokec6 .\cf4 \strokec4 filter\cf6 \strokec6 (\cf4 \strokec4 t \cf6 \strokec6 =>\cf4 \strokec4  t\cf6 \strokec6 .\cf4 \strokec4 swimmerId \cf6 \strokec6 ===\cf4 \strokec4  swimmer\cf6 \strokec6 .\cf4 \strokec4 id\cf6 \strokec6 )\cf4 \strokec4 \
              \cf6 \strokec6 .\cf4 \strokec4 reduce\cf6 \strokec6 ((\cf4 \strokec4 sum\cf6 \strokec6 ,\cf4 \strokec4  t\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  sum \cf6 \strokec6 +\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 t\cf6 \strokec6 .\cf4 \strokec4 points \cf6 \strokec6 ||\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ),\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 );\cf4 \strokec4 \
\
            \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\
                key\cf6 \strokec6 =\{\cf4 \strokec4 swimmer\cf6 \strokec6 .\cf4 \strokec4 id\cf6 \strokec6 \}\cf4 \strokec4 \
                onClick\cf6 \strokec6 =\{()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  setSelectedSwimmerId\cf6 \strokec6 (\cf4 \strokec4 swimmer\cf6 \strokec6 .\cf4 \strokec4 id\cf6 \strokec6 )\}\cf4 \strokec4 \
                className\cf6 \strokec6 =\cf7 \strokec7 "bg-white p-6 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:border-blue-200 transition-all group"\cf4 \strokec4 \
                whileHover\cf6 \strokec6 =\{\{\cf4 \strokec4  scale\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1.01\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
              \cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center justify-between"\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-4"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl"\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 \{\cf4 \strokec4 swimmer\cf6 \strokec6 .\cf4 \strokec4 name\cf6 \strokec6 .\cf4 \strokec4 charAt\cf6 \strokec6 (\cf9 \strokec9 0\cf6 \strokec6 )\}\cf4 \strokec4 \
                    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf4 \strokec4 h3 className\cf6 \strokec6 =\cf7 \strokec7 "text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors"\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 \{\cf4 \strokec4 swimmer\cf6 \strokec6 .\cf4 \strokec4 name\cf6 \strokec6 \}\cf4 \strokec4 \
                      \cf6 \strokec6 </\cf4 \strokec4 h3\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-2 text-sm text-gray-500"\cf6 \strokec6 >\cf4 \strokec4 \
                        \cf6 \strokec6 <\cf5 \strokec5 MapPin\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-3 h-3"\cf4 \strokec4  />\
                        \cf6 \strokec6 \{\cf4 \strokec4 swimmer\cf6 \strokec6 .\cf4 \strokec4 location\cf6 \strokec6 \}\cf4 \strokec4 \
                      \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                  \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                  \
                  \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-6"\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "text-right hidden sm:block"\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-lg font-bold text-gray-900"\cf6 \strokec6 >\{\cf4 \strokec4 swimmerPoints\cf6 \strokec6 \}</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-xs text-gray-500"\cf6 \strokec6 >\cf5 \strokec5 Points\cf6 \strokec6 </\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf5 \strokec5 ChevronRight\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-5 h-5 text-gray-400 group-hover:text-blue-500"\cf4 \strokec4  />\
                  \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 );\cf4 \strokec4 \
          \cf6 \strokec6 \})\}\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\
          initial\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  scale\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.95\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
          animate\cf6 \strokec6 =\{\{\cf4 \strokec4  opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4  scale\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf4 \strokec4  \cf6 \strokec6 \}\}\cf4 \strokec4 \
          className\cf6 \strokec6 =\cf7 \strokec7 "bg-white p-8 rounded-2xl shadow-xl max-w-md mx-auto"\cf4 \strokec4 \
        \cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 h2 className\cf6 \strokec6 =\cf7 \strokec7 "text-2xl font-bold mb-6"\cf6 \strokec6 >\cf5 \strokec5 Create\cf4 \strokec4  \cf5 \strokec5 Swimmer\cf4 \strokec4  \cf5 \strokec5 Profile\cf6 \strokec6 </\cf4 \strokec4 h2\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 form onSubmit\cf6 \strokec6 =\{\cf4 \strokec4 handleSubmit\cf6 \strokec6 \}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "space-y-4"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 Label\cf4 \strokec4  htmlFor\cf6 \strokec6 =\cf7 \strokec7 "name"\cf6 \strokec6 >\cf5 \strokec5 Full\cf4 \strokec4  \cf5 \strokec5 Name\cf6 \strokec6 </\cf5 \strokec5 Label\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 input\
                id\cf6 \strokec6 =\cf7 \strokec7 "name"\cf4 \strokec4 \
                required\
                value\cf6 \strokec6 =\{\cf4 \strokec4 newSwimmer\cf6 \strokec6 .\cf4 \strokec4 name\cf6 \strokec6 \}\cf4 \strokec4 \
                onChange\cf6 \strokec6 =\{\cf4 \strokec4 e \cf6 \strokec6 =>\cf4 \strokec4  setNewSwimmer\cf6 \strokec6 (\{...\cf4 \strokec4 newSwimmer\cf6 \strokec6 ,\cf4 \strokec4  name\cf6 \strokec6 :\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\cf6 \strokec6 \})\}\cf4 \strokec4 \
                className\cf6 \strokec6 =\cf7 \strokec7 "w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"\cf4 \strokec4 \
                placeholder\cf6 \strokec6 =\cf7 \strokec7 "e.g. Michael Phelps"\cf4 \strokec4 \
              />\
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 Label\cf4 \strokec4  htmlFor\cf6 \strokec6 =\cf7 \strokec7 "location"\cf6 \strokec6 >\cf5 \strokec5 Location\cf4 \strokec4  \cf6 \strokec6 /\cf4 \strokec4  \cf5 \strokec5 Team\cf6 \strokec6 </\cf5 \strokec5 Label\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 input\
                id\cf6 \strokec6 =\cf7 \strokec7 "location"\cf4 \strokec4 \
                required\
                value\cf6 \strokec6 =\{\cf4 \strokec4 newSwimmer\cf6 \strokec6 .\cf4 \strokec4 location\cf6 \strokec6 \}\cf4 \strokec4 \
                onChange\cf6 \strokec6 =\{\cf4 \strokec4 e \cf6 \strokec6 =>\cf4 \strokec4  setNewSwimmer\cf6 \strokec6 (\{...\cf4 \strokec4 newSwimmer\cf6 \strokec6 ,\cf4 \strokec4  location\cf6 \strokec6 :\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\cf6 \strokec6 \})\}\cf4 \strokec4 \
                className\cf6 \strokec6 =\cf7 \strokec7 "w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"\cf4 \strokec4 \
                placeholder\cf6 \strokec6 =\cf7 \strokec7 "e.g. Baltimore, MD"\cf4 \strokec4 \
              />\
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex gap-3 pt-4"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 Button\cf4 \strokec4  type\cf6 \strokec6 =\cf7 \strokec7 "button"\cf4 \strokec4  variant\cf6 \strokec6 =\cf7 \strokec7 "outline"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "flex-1"\cf4 \strokec4  onClick\cf6 \strokec6 =\{()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  setIsAdding\cf6 \strokec6 (\cf2 \strokec2 false\cf6 \strokec6 )\}>\cf4 \strokec4 \
                \cf5 \strokec5 Cancel\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 Button\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 Button\cf4 \strokec4  type\cf6 \strokec6 =\cf7 \strokec7 "submit"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "flex-1 bg-blue-600 hover:bg-blue-700"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf5 \strokec5 Create\cf4 \strokec4  \cf5 \strokec5 Profile\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 Button\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 form\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 )\}\cf4 \strokec4 \
    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
  \cf6 \strokec6 );\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf6 \strokec6 \};\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 export\cf4 \strokec4  \cf2 \strokec2 default\cf4 \strokec4  \cf5 \strokec5 SwimmerProfiles\cf6 \strokec6 ;\cf10 \cb1 \strokec10 \
}
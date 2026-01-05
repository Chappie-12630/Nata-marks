{\rtf1\ansi\ansicpg1252\cocoartf2580
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red71\green137\blue205;\red255\green255\blue255;\red202\green202\blue202;
\red54\green192\blue160;\red212\green212\blue212;\red194\green126\blue101;\red79\green122\blue61;\red167\green197\blue151;
}
{\*\expandedcolortbl;;\cssrgb\c33936\c61427\c84130;\cssrgb\c100000\c100000\c100000;\cssrgb\c83229\c83229\c83125;
\cssrgb\c23956\c78894\c69047;\cssrgb\c86370\c86370\c86262;\cssrgb\c80778\c56830\c46925;\cssrgb\c37609\c54466\c30476;\cssrgb\c71008\c80807\c65805;
}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\sl420\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 React\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  useState\cf6 \strokec6 ,\cf4 \strokec4  useEffect \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'react'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  motion\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 AnimatePresence\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'framer-motion'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf5 \strokec5 Waves\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Plus\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Users\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Trophy\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 ArrowLeftRight\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Medal\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'lucide-react'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 AddTimeForm\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/AddTimeForm'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 SwimmerProfiles\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/SwimmerProfiles'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 RecordsView\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/RecordsView'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 ComparisonView\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/ComparisonView'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 Leaderboard\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/Leaderboard'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf5 \strokec5 Tabs\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 TabsContent\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 TabsList\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 TabsTrigger\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/ui/tabs'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  useToast \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/ui/use-toast'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 SwimmingTracker\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 ()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 times\cf6 \strokec6 ,\cf4 \strokec4  setTimes\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 ([]);\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 swimmers\cf6 \strokec6 ,\cf4 \strokec4  setSwimmers\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 ([]);\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 activeTab\cf6 \strokec6 ,\cf4 \strokec4  setActiveTab\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\cf7 \strokec7 'leaderboard'\cf6 \strokec6 );\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    toast\
  \cf6 \strokec6 \}\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useToast\cf6 \strokec6 ();\cf4 \strokec4 \
  useEffect\cf6 \strokec6 (()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    loadData\cf6 \strokec6 ();\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4  \cf6 \strokec6 []);\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  loadData \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 ()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 try\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf2 \strokec2 let\cf4 \strokec4  storedSwimmers \cf6 \strokec6 =\cf4 \strokec4  \cf5 \strokec5 JSON\cf6 \strokec6 .\cf4 \strokec4 parse\cf6 \strokec6 (\cf4 \strokec4 localStorage\cf6 \strokec6 .\cf4 \strokec4 getItem\cf6 \strokec6 (\cf7 \strokec7 'swimmers'\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 ||\cf4 \strokec4  \cf7 \strokec7 '[]'\cf6 \strokec6 );\cf4 \strokec4 \
      \cf2 \strokec2 let\cf4 \strokec4  storedTimes \cf6 \strokec6 =\cf4 \strokec4  \cf5 \strokec5 JSON\cf6 \strokec6 .\cf4 \strokec4 parse\cf6 \strokec6 (\cf4 \strokec4 localStorage\cf6 \strokec6 .\cf4 \strokec4 getItem\cf6 \strokec6 (\cf7 \strokec7 'swimmingTimes'\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 ||\cf4 \strokec4  \cf7 \strokec7 '[]'\cf6 \strokec6 );\cf4 \strokec4 \
\
      \cf8 \strokec8 // Migration for single-user data\cf4 \strokec4 \
      \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 storedTimes\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 >\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 &&\cf4 \strokec4  storedSwimmers\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        \cf2 \strokec2 const\cf4 \strokec4  defaultSwimmer \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
          id\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'default-swimmer'\cf6 \strokec6 ,\cf4 \strokec4 \
          name\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'My Profile'\cf6 \strokec6 ,\cf4 \strokec4 \
          location\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'Home Pool'\cf6 \strokec6 ,\cf4 \strokec4 \
          createdAt\cf6 \strokec6 :\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 ().\cf4 \strokec4 toISOString\cf6 \strokec6 ()\cf4 \strokec4 \
        \cf6 \strokec6 \};\cf4 \strokec4 \
        storedSwimmers \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 defaultSwimmer\cf6 \strokec6 ];\cf4 \strokec4 \
        storedTimes \cf6 \strokec6 =\cf4 \strokec4  storedTimes\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 (\cf4 \strokec4 t \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4 \
          \cf6 \strokec6 ...\cf4 \strokec4 t\cf6 \strokec6 ,\cf4 \strokec4 \
          swimmerId\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'default-swimmer'\cf6 \strokec6 ,\cf4 \strokec4 \
          placement\cf6 \strokec6 :\cf4 \strokec4  t\cf6 \strokec6 .\cf4 \strokec4 placement \cf6 \strokec6 ||\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4 \
          points\cf6 \strokec6 :\cf4 \strokec4  t\cf6 \strokec6 .\cf4 \strokec4 points \cf6 \strokec6 ||\cf4 \strokec4  \cf9 \strokec9 20\cf4 \strokec4 \
        \cf6 \strokec6 \}));\cf4 \strokec4 \
        localStorage\cf6 \strokec6 .\cf4 \strokec4 setItem\cf6 \strokec6 (\cf7 \strokec7 'swimmers'\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 JSON\cf6 \strokec6 .\cf4 \strokec4 stringify\cf6 \strokec6 (\cf4 \strokec4 storedSwimmers\cf6 \strokec6 ));\cf4 \strokec4 \
        localStorage\cf6 \strokec6 .\cf4 \strokec4 setItem\cf6 \strokec6 (\cf7 \strokec7 'swimmingTimes'\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 JSON\cf6 \strokec6 .\cf4 \strokec4 stringify\cf6 \strokec6 (\cf4 \strokec4 storedTimes\cf6 \strokec6 ));\cf4 \strokec4 \
      \cf6 \strokec6 \}\cf4 \strokec4 \
      setSwimmers\cf6 \strokec6 (\cf4 \strokec4 storedSwimmers\cf6 \strokec6 );\cf4 \strokec4 \
      setTimes\cf6 \strokec6 (\cf4 \strokec4 storedTimes\cf6 \strokec6 );\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 catch\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 error\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      console\cf6 \strokec6 .\cf4 \strokec4 error\cf6 \strokec6 (\cf4 \strokec4 error\cf6 \strokec6 );\cf4 \strokec4 \
      toast\cf6 \strokec6 (\{\cf4 \strokec4 \
        title\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Error loading data"\cf6 \strokec6 ,\cf4 \strokec4 \
        description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Failed to load swimming data."\cf6 \strokec6 ,\cf4 \strokec4 \
        variant\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "destructive"\cf4 \strokec4 \
      \cf6 \strokec6 \});\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  saveData \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 newSwimmers\cf6 \strokec6 ,\cf4 \strokec4  newTimes\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 try\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 newSwimmers\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        localStorage\cf6 \strokec6 .\cf4 \strokec4 setItem\cf6 \strokec6 (\cf7 \strokec7 'swimmers'\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 JSON\cf6 \strokec6 .\cf4 \strokec4 stringify\cf6 \strokec6 (\cf4 \strokec4 newSwimmers\cf6 \strokec6 ));\cf4 \strokec4 \
        setSwimmers\cf6 \strokec6 (\cf4 \strokec4 newSwimmers\cf6 \strokec6 );\cf4 \strokec4 \
      \cf6 \strokec6 \}\cf4 \strokec4 \
      \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 newTimes\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
        localStorage\cf6 \strokec6 .\cf4 \strokec4 setItem\cf6 \strokec6 (\cf7 \strokec7 'swimmingTimes'\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 JSON\cf6 \strokec6 .\cf4 \strokec4 stringify\cf6 \strokec6 (\cf4 \strokec4 newTimes\cf6 \strokec6 ));\cf4 \strokec4 \
        setTimes\cf6 \strokec6 (\cf4 \strokec4 newTimes\cf6 \strokec6 );\cf4 \strokec4 \
      \cf6 \strokec6 \}\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 catch\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 error\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      toast\cf6 \strokec6 (\{\cf4 \strokec4 \
        title\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Error saving"\cf6 \strokec6 ,\cf4 \strokec4 \
        description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Failed to save data."\cf6 \strokec6 ,\cf4 \strokec4 \
        variant\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "destructive"\cf4 \strokec4 \
      \cf6 \strokec6 \});\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  addSwimmer \cf6 \strokec6 =\cf4 \strokec4  swimmerData \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  newSwimmer \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf6 \strokec6 ...\cf4 \strokec4 swimmerData\cf6 \strokec6 ,\cf4 \strokec4 \
      id\cf6 \strokec6 :\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 .\cf4 \strokec4 now\cf6 \strokec6 ().\cf4 \strokec4 toString\cf6 \strokec6 (),\cf4 \strokec4 \
      createdAt\cf6 \strokec6 :\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 ().\cf4 \strokec4 toISOString\cf6 \strokec6 ()\cf4 \strokec4 \
    \cf6 \strokec6 \};\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  updatedSwimmers \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [...\cf4 \strokec4 swimmers\cf6 \strokec6 ,\cf4 \strokec4  newSwimmer\cf6 \strokec6 ];\cf4 \strokec4 \
    saveData\cf6 \strokec6 (\cf4 \strokec4 updatedSwimmers\cf6 \strokec6 ,\cf4 \strokec4  \cf2 \strokec2 null\cf6 \strokec6 );\cf4 \strokec4 \
    toast\cf6 \strokec6 (\{\cf4 \strokec4 \
      title\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Profile Created"\cf6 \strokec6 ,\cf4 \strokec4 \
      description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 `\cf6 \strokec6 $\{\cf4 \strokec4 newSwimmer\cf6 \strokec6 .\cf4 \strokec4 name\cf6 \strokec6 \}\cf7 \strokec7  has been added.`\cf4 \strokec4 \
    \cf6 \strokec6 \});\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  addTime \cf6 \strokec6 =\cf4 \strokec4  newTime \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  timeWithId \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      \cf6 \strokec6 ...\cf4 \strokec4 newTime\cf6 \strokec6 ,\cf4 \strokec4 \
      id\cf6 \strokec6 :\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 .\cf4 \strokec4 now\cf6 \strokec6 ().\cf4 \strokec4 toString\cf6 \strokec6 (),\cf4 \strokec4 \
      createdAt\cf6 \strokec6 :\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 ().\cf4 \strokec4 toISOString\cf6 \strokec6 ()\cf4 \strokec4 \
    \cf6 \strokec6 \};\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  updatedTimes \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [...\cf4 \strokec4 times\cf6 \strokec6 ,\cf4 \strokec4  timeWithId\cf6 \strokec6 ];\cf4 \strokec4 \
    saveData\cf6 \strokec6 (\cf2 \strokec2 null\cf6 \strokec6 ,\cf4 \strokec4  updatedTimes\cf6 \strokec6 );\cf4 \strokec4 \
    toast\cf6 \strokec6 (\{\cf4 \strokec4 \
      title\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Time logged successfully!"\cf6 \strokec6 ,\cf4 \strokec4 \
      description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 `\cf6 \strokec6 $\{\cf4 \strokec4 newTime\cf6 \strokec6 .\cf4 \strokec4 distance\cf6 \strokec6 \}\cf7 \strokec7  \cf6 \strokec6 $\{\cf4 \strokec4 newTime\cf6 \strokec6 .\cf4 \strokec4 style\cf6 \strokec6 \}\cf7 \strokec7  - \cf6 \strokec6 $\{\cf4 \strokec4 newTime\cf6 \strokec6 .\cf4 \strokec4 time\cf6 \strokec6 \}\cf7 \strokec7 `\cf4 \strokec4 \
    \cf6 \strokec6 \});\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  deleteTime \cf6 \strokec6 =\cf4 \strokec4  id \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  updatedTimes \cf6 \strokec6 =\cf4 \strokec4  times\cf6 \strokec6 .\cf4 \strokec4 filter\cf6 \strokec6 (\cf4 \strokec4 time \cf6 \strokec6 =>\cf4 \strokec4  time\cf6 \strokec6 .\cf4 \strokec4 id \cf6 \strokec6 !==\cf4 \strokec4  id\cf6 \strokec6 );\cf4 \strokec4 \
    saveData\cf6 \strokec6 (\cf2 \strokec2 null\cf6 \strokec6 ,\cf4 \strokec4  updatedTimes\cf6 \strokec6 );\cf4 \strokec4 \
    toast\cf6 \strokec6 (\{\cf4 \strokec4 \
      title\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Time deleted"\cf6 \strokec6 ,\cf4 \strokec4 \
      description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Swimming time has been removed."\cf4 \strokec4 \
    \cf6 \strokec6 \});\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
  \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "min-h-screen py-8 px-4"\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "max-w-7xl mx-auto"\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 header initial\cf6 \strokec6 =\{\{\cf4 \strokec4 \
        opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
        y\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 -\cf9 \strokec9 20\cf4 \strokec4 \
      \cf6 \strokec6 \}\}\cf4 \strokec4  animate\cf6 \strokec6 =\{\{\cf4 \strokec4 \
        opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4 \
        y\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4 \
      \cf6 \strokec6 \}\}\cf4 \strokec4  transition\cf6 \strokec6 =\{\{\cf4 \strokec4 \
        duration\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.5\cf4 \strokec4 \
      \cf6 \strokec6 \}\}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "text-center mb-8"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center justify-center gap-3 mb-3"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div animate\cf6 \strokec6 =\{\{\cf4 \strokec4 \
            rotate\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 [\cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  \cf9 \strokec9 10\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 -\cf9 \strokec9 10\cf6 \strokec6 ,\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ]\cf4 \strokec4 \
          \cf6 \strokec6 \}\}\cf4 \strokec4  transition\cf6 \strokec6 =\{\{\cf4 \strokec4 \
            duration\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 2\cf6 \strokec6 ,\cf4 \strokec4 \
            repeat\cf6 \strokec6 :\cf4 \strokec4  \cf5 \strokec5 Infinity\cf6 \strokec6 ,\cf4 \strokec4 \
            repeatDelay\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf4 \strokec4 \
          \cf6 \strokec6 \}\}>\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 Waves\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-12 h-12 text-blue-600"\cf4 \strokec4  />\
            \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 h1 className\cf6 \strokec6 =\cf7 \strokec7 "text-4xl md:text-5xl font-bold text-gray-900"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf5 \strokec5 SwimTracker\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 h1\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-600 text-lg"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf5 \strokec5 Multi\cf6 \strokec6 -\cf4 \strokec4 swimmer performance tracking \cf6 \strokec6 &\cf4 \strokec4  analysis\
          \cf6 \strokec6 </\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 header\cf6 \strokec6 >\cf4 \strokec4 \
\
        \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div initial\cf6 \strokec6 =\{\{\cf4 \strokec4 \
        opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
        y\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 20\cf4 \strokec4 \
      \cf6 \strokec6 \}\}\cf4 \strokec4  animate\cf6 \strokec6 =\{\{\cf4 \strokec4 \
        opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4 \
        y\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4 \
      \cf6 \strokec6 \}\}\cf4 \strokec4  transition\cf6 \strokec6 =\{\{\cf4 \strokec4 \
        duration\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.5\cf6 \strokec6 ,\cf4 \strokec4 \
        delay\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.2\cf4 \strokec4 \
      \cf6 \strokec6 \}\}>\cf4 \strokec4 \
          \cf6 \strokec6 <\cf5 \strokec5 Tabs\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 activeTab\cf6 \strokec6 \}\cf4 \strokec4  onValueChange\cf6 \strokec6 =\{\cf4 \strokec4 setActiveTab\cf6 \strokec6 \}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-full"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf5 \strokec5 TabsList\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "grid w-full grid-cols-5 mb-8 bg-white shadow-md p-1 h-auto"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 TabsTrigger\cf4 \strokec4  value\cf6 \strokec6 =\cf7 \strokec7 "leaderboard"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "data-[state=active]:bg-blue-600 data-[state=active]:text-white py-3"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf5 \strokec5 Medal\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-4 h-4 mr-0 md:mr-2"\cf4 \strokec4  />\
                \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "hidden md:inline"\cf6 \strokec6 >\cf5 \strokec5 Leaderboard\cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 TabsTrigger\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 TabsTrigger\cf4 \strokec4  value\cf6 \strokec6 =\cf7 \strokec7 "profiles"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "data-[state=active]:bg-blue-600 data-[state=active]:text-white py-3"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf5 \strokec5 Users\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-4 h-4 mr-0 md:mr-2"\cf4 \strokec4  />\
                \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "hidden md:inline"\cf6 \strokec6 >\cf5 \strokec5 Profiles\cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 TabsTrigger\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 TabsTrigger\cf4 \strokec4  value\cf6 \strokec6 =\cf7 \strokec7 "add"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "data-[state=active]:bg-blue-600 data-[state=active]:text-white py-3"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf5 \strokec5 Plus\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-4 h-4 mr-0 md:mr-2"\cf4 \strokec4  />\
                \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "hidden md:inline"\cf6 \strokec6 >\cf5 \strokec5 New\cf4 \strokec4  \cf5 \strokec5 Time\cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 TabsTrigger\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 TabsTrigger\cf4 \strokec4  value\cf6 \strokec6 =\cf7 \strokec7 "compare"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "data-[state=active]:bg-blue-600 data-[state=active]:text-white py-3"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf5 \strokec5 ArrowLeftRight\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-4 h-4 mr-0 md:mr-2"\cf4 \strokec4  />\
                \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "hidden md:inline"\cf6 \strokec6 >\cf5 \strokec5 Compare\cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 TabsTrigger\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 TabsTrigger\cf4 \strokec4  value\cf6 \strokec6 =\cf7 \strokec7 "records"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "data-[state=active]:bg-blue-600 data-[state=active]:text-white py-3"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf5 \strokec5 Trophy\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-4 h-4 mr-0 md:mr-2"\cf4 \strokec4  />\
                \cf6 \strokec6 <\cf4 \strokec4 span className\cf6 \strokec6 =\cf7 \strokec7 "hidden md:inline"\cf6 \strokec6 >\cf5 \strokec5 Records\cf6 \strokec6 </\cf4 \strokec4 span\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 TabsTrigger\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 </\cf5 \strokec5 TabsList\cf6 \strokec6 >\cf4 \strokec4 \
\
            \cf6 \strokec6 <\cf5 \strokec5 AnimatePresence\cf4 \strokec4  mode\cf6 \strokec6 =\cf7 \strokec7 "wait"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 TabsContent\cf4 \strokec4  value\cf6 \strokec6 =\cf7 \strokec7 "leaderboard"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "mt-0"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div key\cf6 \strokec6 =\cf7 \strokec7 "leaderboard"\cf4 \strokec4  initial\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 -\cf9 \strokec9 20\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  animate\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  exit\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 20\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  transition\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                duration\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.3\cf4 \strokec4 \
              \cf6 \strokec6 \}\}>\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf5 \strokec5 Leaderboard\cf4 \strokec4  swimmers\cf6 \strokec6 =\{\cf4 \strokec4 swimmers\cf6 \strokec6 \}\cf4 \strokec4  times\cf6 \strokec6 =\{\cf4 \strokec4 times\cf6 \strokec6 \}\cf4 \strokec4  />\
                \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 TabsContent\cf6 \strokec6 >\cf4 \strokec4 \
\
              \cf6 \strokec6 <\cf5 \strokec5 TabsContent\cf4 \strokec4  value\cf6 \strokec6 =\cf7 \strokec7 "profiles"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "mt-0"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div key\cf6 \strokec6 =\cf7 \strokec7 "profiles"\cf4 \strokec4  initial\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 -\cf9 \strokec9 20\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  animate\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  exit\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 20\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  transition\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                duration\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.3\cf4 \strokec4 \
              \cf6 \strokec6 \}\}>\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf5 \strokec5 SwimmerProfiles\cf4 \strokec4  swimmers\cf6 \strokec6 =\{\cf4 \strokec4 swimmers\cf6 \strokec6 \}\cf4 \strokec4  times\cf6 \strokec6 =\{\cf4 \strokec4 times\cf6 \strokec6 \}\cf4 \strokec4  onAddSwimmer\cf6 \strokec6 =\{\cf4 \strokec4 addSwimmer\cf6 \strokec6 \}\cf4 \strokec4  onDeleteTime\cf6 \strokec6 =\{\cf4 \strokec4 deleteTime\cf6 \strokec6 \}\cf4 \strokec4  />\
                \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 TabsContent\cf6 \strokec6 >\cf4 \strokec4 \
\
              \cf6 \strokec6 <\cf5 \strokec5 TabsContent\cf4 \strokec4  value\cf6 \strokec6 =\cf7 \strokec7 "add"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "mt-0"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div key\cf6 \strokec6 =\cf7 \strokec7 "add"\cf4 \strokec4  initial\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 -\cf9 \strokec9 20\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  animate\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  exit\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 20\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  transition\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                duration\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.3\cf4 \strokec4 \
              \cf6 \strokec6 \}\}>\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf5 \strokec5 AddTimeForm\cf4 \strokec4  onAddTime\cf6 \strokec6 =\{\cf4 \strokec4 addTime\cf6 \strokec6 \}\cf4 \strokec4  onSuccess\cf6 \strokec6 =\{()\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  setActiveTab\cf6 \strokec6 (\cf7 \strokec7 'profiles'\cf6 \strokec6 )\}\cf4 \strokec4  swimmers\cf6 \strokec6 =\{\cf4 \strokec4 swimmers\cf6 \strokec6 \}\cf4 \strokec4  />\
                \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 TabsContent\cf6 \strokec6 >\cf4 \strokec4 \
\
              \cf6 \strokec6 <\cf5 \strokec5 TabsContent\cf4 \strokec4  value\cf6 \strokec6 =\cf7 \strokec7 "compare"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "mt-0"\cf6 \strokec6 >\cf4 \strokec4 \
                 \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div key\cf6 \strokec6 =\cf7 \strokec7 "compare"\cf4 \strokec4  initial\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 -\cf9 \strokec9 20\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  animate\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  exit\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 20\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  transition\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                duration\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.3\cf4 \strokec4 \
              \cf6 \strokec6 \}\}>\cf4 \strokec4 \
                    \cf6 \strokec6 <\cf5 \strokec5 ComparisonView\cf4 \strokec4  swimmers\cf6 \strokec6 =\{\cf4 \strokec4 swimmers\cf6 \strokec6 \}\cf4 \strokec4  times\cf6 \strokec6 =\{\cf4 \strokec4 times\cf6 \strokec6 \}\cf4 \strokec4  />\
                 \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 TabsContent\cf6 \strokec6 >\cf4 \strokec4 \
\
              \cf6 \strokec6 <\cf5 \strokec5 TabsContent\cf4 \strokec4  value\cf6 \strokec6 =\cf7 \strokec7 "records"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "mt-0"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div key\cf6 \strokec6 =\cf7 \strokec7 "records"\cf4 \strokec4  initial\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 -\cf9 \strokec9 20\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  animate\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  exit\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
                x\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 20\cf4 \strokec4 \
              \cf6 \strokec6 \}\}\cf4 \strokec4  transition\cf6 \strokec6 =\{\{\cf4 \strokec4 \
                duration\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.3\cf4 \strokec4 \
              \cf6 \strokec6 \}\}>\cf4 \strokec4 \
                  \cf6 \strokec6 <\cf5 \strokec5 RecordsView\cf4 \strokec4  times\cf6 \strokec6 =\{\cf4 \strokec4 times\cf6 \strokec6 \}\cf4 \strokec4  swimmers\cf6 \strokec6 =\{\cf4 \strokec4 swimmers\cf6 \strokec6 \}\cf4 \strokec4  />\
                \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 TabsContent\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 </\cf5 \strokec5 AnimatePresence\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf5 \strokec5 Tabs\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >;\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf6 \strokec6 \};\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 export\cf4 \strokec4  \cf2 \strokec2 default\cf4 \strokec4  \cf5 \strokec5 SwimmingTracker\cf6 \strokec6 ;\cf4 \strokec4 \
}
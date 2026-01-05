{\rtf1\ansi\ansicpg1252\cocoartf2580
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red71\green137\blue205;\red255\green255\blue255;\red202\green202\blue202;
\red54\green192\blue160;\red212\green212\blue212;\red194\green126\blue101;\red79\green122\blue61;\red167\green197\blue151;
}
{\*\expandedcolortbl;;\cssrgb\c33936\c61427\c84130;\cssrgb\c100000\c100000\c100000;\cssrgb\c83229\c83229\c83125;
\cssrgb\c23956\c78894\c69047;\cssrgb\c86370\c86370\c86262;\cssrgb\c80778\c56830\c46925;\cssrgb\c37609\c54466\c30476;\cssrgb\c71008\c80807\c65805;
}
\margl1440\margr1440\vieww13540\viewh9540\viewkind0
\deftab720
\pard\pardeftab720\sl420\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 React\cf6 \strokec6 ,\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  useState \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'react'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  motion \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'framer-motion'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf5 \strokec5 Plus\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Clock\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Medal\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 MapPin\cf6 \strokec6 ,\cf4 \strokec4  \cf5 \strokec5 Waves\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 'lucide-react'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf5 \strokec5 Button\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/ui/button'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  \cf5 \strokec5 Label\cf4 \strokec4  \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/ui/label'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4  useToast \cf6 \strokec6 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf7 \strokec7 '@/components/ui/use-toast'\cf6 \strokec6 ;\cf4 \strokec4 \
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 DISTANCES\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 '50m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '100m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '200m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '400m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '500m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '800m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '1500m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '1km'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '1.5km'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '2km'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '3km'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '5km'\cf6 \strokec6 ];\cf4 \strokec4 \
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 STYLES\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 'Freestyle'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Breaststroke'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Butterfly'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Backstroke'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Medley'\cf6 \strokec6 ];\cf4 \strokec4 \
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 POOL_SIZES\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 [\cf7 \strokec7 '25m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '50m'\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 'Open Water'\cf6 \strokec6 ];\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf8 \strokec8 // Approximate World Record Base Times (in seconds) for FINA point calculation (Men's LCM reference)\cf4 \strokec4 \
\cf8 \strokec8 // Note: FINA points are strictly for pool swimming, Open Water usually uses different scales or doesn't apply standard FINA points in the same way.\cf4 \strokec4 \
\cf8 \strokec8 // We will apply 0 points or skip calculation for non-standard pool distances if base time missing.\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 BASE_TIMES\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf7 \strokec7 'Freestyle'\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf7 \strokec7 '50m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 20.91\cf6 \strokec6 ,\cf4 \strokec4 \
    \cf7 \strokec7 '100m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 46.80\cf6 \strokec6 ,\cf4 \strokec4 \
    \cf7 \strokec7 '200m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 102.00\cf6 \strokec6 ,\cf4 \strokec4 \
    \cf7 \strokec7 '400m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 220.07\cf6 \strokec6 ,\cf4 \strokec4 \
    \cf7 \strokec7 '800m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 452.12\cf6 \strokec6 ,\cf4 \strokec4 \
    \cf7 \strokec7 '1500m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 871.02\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4 \
  \cf7 \strokec7 'Backstroke'\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf7 \strokec7 '50m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 23.55\cf6 \strokec6 ,\cf4 \strokec4 \
    \cf7 \strokec7 '100m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 51.60\cf6 \strokec6 ,\cf4 \strokec4 \
    \cf7 \strokec7 '200m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 111.92\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4 \
  \cf7 \strokec7 'Breaststroke'\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf7 \strokec7 '50m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 25.95\cf6 \strokec6 ,\cf4 \strokec4 \
    \cf7 \strokec7 '100m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 56.88\cf6 \strokec6 ,\cf4 \strokec4 \
    \cf7 \strokec7 '200m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 125.48\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4 \
  \cf7 \strokec7 'Butterfly'\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf7 \strokec7 '50m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 22.27\cf6 \strokec6 ,\cf4 \strokec4 \
    \cf7 \strokec7 '100m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 49.45\cf6 \strokec6 ,\cf4 \strokec4 \
    \cf7 \strokec7 '200m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 110.34\cf4 \strokec4 \
  \cf6 \strokec6 \},\cf4 \strokec4 \
  \cf7 \strokec7 'Medley'\cf6 \strokec6 :\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf7 \strokec7 '200m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 114.00\cf6 \strokec6 ,\cf4 \strokec4 \
    \cf7 \strokec7 '400m'\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 242.50\cf4 \strokec4 \
  \cf6 \strokec6 \}\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf6 \strokec6 \};\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 AddTimeForm\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4 \
  onAddTime\cf6 \strokec6 ,\cf4 \strokec4 \
  onSuccess\cf6 \strokec6 ,\cf4 \strokec4 \
  swimmers\
\pard\pardeftab720\sl420\partightenfactor0
\cf6 \strokec6 \})\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    toast\
  \cf6 \strokec6 \}\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useToast\cf6 \strokec6 ();\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  \cf6 \strokec6 [\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4  setFormData\cf6 \strokec6 ]\cf4 \strokec4  \cf6 \strokec6 =\cf4 \strokec4  useState\cf6 \strokec6 (\{\cf4 \strokec4 \
    swimmerId\cf6 \strokec6 :\cf4 \strokec4  swimmers\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 1\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  swimmers\cf6 \strokec6 [\cf9 \strokec9 0\cf6 \strokec6 ].\cf4 \strokec4 id \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4 \
    distance\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 '100m'\cf6 \strokec6 ,\cf4 \strokec4 \
    style\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 'Freestyle'\cf6 \strokec6 ,\cf4 \strokec4 \
    poolSize\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 '50m'\cf6 \strokec6 ,\cf4 \strokec4 \
    minutes\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4 \
    seconds\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4 \
    milliseconds\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4 \
    placement\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 '1'\cf6 \strokec6 ,\cf4 \strokec4 \
    date\cf6 \strokec6 :\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf5 \strokec5 Date\cf6 \strokec6 ().\cf4 \strokec4 toISOString\cf6 \strokec6 ().\cf4 \strokec4 split\cf6 \strokec6 (\cf7 \strokec7 'T'\cf6 \strokec6 )[\cf9 \strokec9 0\cf6 \strokec6 ],\cf4 \strokec4 \
    competition\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4 \
    competitionLocation\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf4 \strokec4 \
  \cf6 \strokec6 \});\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  calculatePoints \cf6 \strokec6 =\cf4 \strokec4  place \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  \cf5 \strokec5 Math\cf6 \strokec6 .\cf4 \strokec4 max\cf6 \strokec6 (\cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4  \cf9 \strokec9 21\cf4 \strokec4  \cf6 \strokec6 -\cf4 \strokec4  parseInt\cf6 \strokec6 (\cf4 \strokec4 place \cf6 \strokec6 ||\cf4 \strokec4  \cf9 \strokec9 21\cf6 \strokec6 ));\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  calculateFinaPoints \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 totalSeconds\cf6 \strokec6 ,\cf4 \strokec4  distance\cf6 \strokec6 ,\cf4 \strokec4  style\cf6 \strokec6 ,\cf4 \strokec4  poolSize\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf8 \strokec8 // FINA points are typically for 50m (LCM) or 25m (SCM) pools.\cf4 \strokec4 \
    \cf8 \strokec8 // If it's Open Water, we skip FINA points for now as the calculation differs significantly.\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 poolSize \cf6 \strokec6 ===\cf4 \strokec4  \cf7 \strokec7 'Open Water'\cf6 \strokec6 )\cf4 \strokec4  \cf2 \strokec2 return\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ;\cf4 \strokec4 \
\
    \cf8 \strokec8 // Simplification: Using LCM base times. For accurate SCM, different base times are needed.\cf4 \strokec4 \
    \cf8 \strokec8 // This provides a consistent "score" based on LCM standards for now.\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  baseTime \cf6 \strokec6 =\cf4 \strokec4  \cf5 \strokec5 BASE_TIMES\cf6 \strokec6 [\cf4 \strokec4 style\cf6 \strokec6 ]?.[\cf4 \strokec4 distance\cf6 \strokec6 ];\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 baseTime \cf6 \strokec6 ||\cf4 \strokec4  totalSeconds \cf6 \strokec6 <=\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 )\cf4 \strokec4  \cf2 \strokec2 return\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  \cf5 \strokec5 Math\cf6 \strokec6 .\cf4 \strokec4 floor\cf6 \strokec6 (\cf9 \strokec9 1000\cf4 \strokec4  \cf6 \strokec6 *\cf4 \strokec4  \cf5 \strokec5 Math\cf6 \strokec6 .\cf4 \strokec4 pow\cf6 \strokec6 (\cf4 \strokec4 baseTime \cf6 \strokec6 /\cf4 \strokec4  totalSeconds\cf6 \strokec6 ,\cf4 \strokec4  \cf9 \strokec9 3\cf6 \strokec6 ));\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
  \cf2 \strokec2 const\cf4 \strokec4  handleSubmit \cf6 \strokec6 =\cf4 \strokec4  e \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    e\cf6 \strokec6 .\cf4 \strokec4 preventDefault\cf6 \strokec6 ();\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 swimmerId\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      toast\cf6 \strokec6 (\{\cf4 \strokec4 \
        title\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Swimmer Required"\cf6 \strokec6 ,\cf4 \strokec4 \
        description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Please select a swimmer for this time."\cf6 \strokec6 ,\cf4 \strokec4 \
        variant\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "destructive"\cf4 \strokec4 \
      \cf6 \strokec6 \});\cf4 \strokec4 \
      \cf2 \strokec2 return\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (!\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 seconds \cf6 \strokec6 ||\cf4 \strokec4  \cf6 \strokec6 !\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      toast\cf6 \strokec6 (\{\cf4 \strokec4 \
        title\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Missing information"\cf6 \strokec6 ,\cf4 \strokec4 \
        description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Please fill in all required fields."\cf6 \strokec6 ,\cf4 \strokec4 \
        variant\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "destructive"\cf4 \strokec4 \
      \cf6 \strokec6 \});\cf4 \strokec4 \
      \cf2 \strokec2 return\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  minutes \cf6 \strokec6 =\cf4 \strokec4  parseInt\cf6 \strokec6 (\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 minutes\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 ||\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  seconds \cf6 \strokec6 =\cf4 \strokec4  parseInt\cf6 \strokec6 (\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 seconds\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 ||\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  milliseconds \cf6 \strokec6 =\cf4 \strokec4  parseInt\cf6 \strokec6 (\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 milliseconds\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 ||\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 seconds \cf6 \strokec6 <\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 ||\cf4 \strokec4  seconds \cf6 \strokec6 >=\cf4 \strokec4  \cf9 \strokec9 60\cf4 \strokec4  \cf6 \strokec6 ||\cf4 \strokec4  milliseconds \cf6 \strokec6 <\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 ||\cf4 \strokec4  milliseconds \cf6 \strokec6 >=\cf4 \strokec4  \cf9 \strokec9 100\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      toast\cf6 \strokec6 (\{\cf4 \strokec4 \
        title\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Invalid time"\cf6 \strokec6 ,\cf4 \strokec4 \
        description\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "Please enter valid time values."\cf6 \strokec6 ,\cf4 \strokec4 \
        variant\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 "destructive"\cf4 \strokec4 \
      \cf6 \strokec6 \});\cf4 \strokec4 \
      \cf2 \strokec2 return\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  timeString \cf6 \strokec6 =\cf4 \strokec4  \cf7 \strokec7 `\cf6 \strokec6 $\{\cf4 \strokec4 minutes \cf6 \strokec6 >\cf4 \strokec4  \cf9 \strokec9 0\cf4 \strokec4  \cf6 \strokec6 ?\cf4 \strokec4  minutes \cf6 \strokec6 +\cf4 \strokec4  \cf7 \strokec7 ':'\cf4 \strokec4  \cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 \}$\{\cf4 \strokec4 seconds\cf6 \strokec6 .\cf4 \strokec4 toString\cf6 \strokec6 ().\cf4 \strokec4 padStart\cf6 \strokec6 (\cf9 \strokec9 2\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '0'\cf6 \strokec6 )\}\cf7 \strokec7 .\cf6 \strokec6 $\{\cf4 \strokec4 milliseconds\cf6 \strokec6 .\cf4 \strokec4 toString\cf6 \strokec6 ().\cf4 \strokec4 padStart\cf6 \strokec6 (\cf9 \strokec9 2\cf6 \strokec6 ,\cf4 \strokec4  \cf7 \strokec7 '0'\cf6 \strokec6 )\}\cf7 \strokec7 `\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  totalSeconds \cf6 \strokec6 =\cf4 \strokec4  minutes \cf6 \strokec6 *\cf4 \strokec4  \cf9 \strokec9 60\cf4 \strokec4  \cf6 \strokec6 +\cf4 \strokec4  seconds \cf6 \strokec6 +\cf4 \strokec4  milliseconds \cf6 \strokec6 /\cf4 \strokec4  \cf9 \strokec9 100\cf6 \strokec6 ;\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  points \cf6 \strokec6 =\cf4 \strokec4  calculatePoints\cf6 \strokec6 (\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 placement\cf6 \strokec6 );\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  finaPoints \cf6 \strokec6 =\cf4 \strokec4  calculateFinaPoints\cf6 \strokec6 (\cf4 \strokec4 totalSeconds\cf6 \strokec6 ,\cf4 \strokec4  formData\cf6 \strokec6 .\cf4 \strokec4 distance\cf6 \strokec6 ,\cf4 \strokec4  formData\cf6 \strokec6 .\cf4 \strokec4 style\cf6 \strokec6 ,\cf4 \strokec4  formData\cf6 \strokec6 .\cf4 \strokec4 poolSize\cf6 \strokec6 );\cf4 \strokec4 \
    \cf2 \strokec2 const\cf4 \strokec4  newTime \cf6 \strokec6 =\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      swimmerId\cf6 \strokec6 :\cf4 \strokec4  formData\cf6 \strokec6 .\cf4 \strokec4 swimmerId\cf6 \strokec6 ,\cf4 \strokec4 \
      distance\cf6 \strokec6 :\cf4 \strokec4  formData\cf6 \strokec6 .\cf4 \strokec4 distance\cf6 \strokec6 ,\cf4 \strokec4 \
      style\cf6 \strokec6 :\cf4 \strokec4  formData\cf6 \strokec6 .\cf4 \strokec4 style\cf6 \strokec6 ,\cf4 \strokec4 \
      poolSize\cf6 \strokec6 :\cf4 \strokec4  formData\cf6 \strokec6 .\cf4 \strokec4 poolSize\cf6 \strokec6 ,\cf4 \strokec4 \
      time\cf6 \strokec6 :\cf4 \strokec4  timeString\cf6 \strokec6 ,\cf4 \strokec4 \
      totalSeconds\cf6 \strokec6 :\cf4 \strokec4  totalSeconds\cf6 \strokec6 ,\cf4 \strokec4 \
      placement\cf6 \strokec6 :\cf4 \strokec4  parseInt\cf6 \strokec6 (\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 placement\cf6 \strokec6 ),\cf4 \strokec4 \
      points\cf6 \strokec6 :\cf4 \strokec4  points\cf6 \strokec6 ,\cf4 \strokec4 \
      finaPoints\cf6 \strokec6 :\cf4 \strokec4  finaPoints\cf6 \strokec6 ,\cf4 \strokec4 \
      date\cf6 \strokec6 :\cf4 \strokec4  formData\cf6 \strokec6 .\cf4 \strokec4 date\cf6 \strokec6 ,\cf4 \strokec4 \
      competition\cf6 \strokec6 :\cf4 \strokec4  formData\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 ,\cf4 \strokec4 \
      competitionLocation\cf6 \strokec6 :\cf4 \strokec4  formData\cf6 \strokec6 .\cf4 \strokec4 competitionLocation\
    \cf6 \strokec6 \};\cf4 \strokec4 \
    onAddTime\cf6 \strokec6 (\cf4 \strokec4 newTime\cf6 \strokec6 );\cf4 \strokec4 \
    setFormData\cf6 \strokec6 (\cf4 \strokec4 prev \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 (\{\cf4 \strokec4 \
      \cf6 \strokec6 ...\cf4 \strokec4 prev\cf6 \strokec6 ,\cf4 \strokec4 \
      minutes\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4 \
      seconds\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4 \
      milliseconds\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4 \
      competition\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf6 \strokec6 ,\cf4 \strokec4 \
      competitionLocation\cf6 \strokec6 :\cf4 \strokec4  \cf7 \strokec7 ''\cf4 \strokec4 \
    \cf6 \strokec6 \}));\cf4 \strokec4 \
    \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 onSuccess\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
      onSuccess\cf6 \strokec6 ();\cf4 \strokec4 \
    \cf6 \strokec6 \}\cf4 \strokec4 \
  \cf6 \strokec6 \};\cf4 \strokec4 \
  \cf2 \strokec2 if\cf4 \strokec4  \cf6 \strokec6 (\cf4 \strokec4 swimmers\cf6 \strokec6 .\cf4 \strokec4 length \cf6 \strokec6 ===\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 )\cf4 \strokec4  \cf6 \strokec6 \{\cf4 \strokec4 \
    \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "bg-yellow-50 border border-yellow-200 rounded-xl p-8 text-center"\cf6 \strokec6 >\cf4 \strokec4 \
           \cf6 \strokec6 <\cf4 \strokec4 h3 className\cf6 \strokec6 =\cf7 \strokec7 "text-lg font-bold text-yellow-800 mb-2"\cf6 \strokec6 >\cf5 \strokec5 No\cf4 \strokec4  \cf5 \strokec5 Swimmers\cf4 \strokec4  \cf5 \strokec5 Found\cf6 \strokec6 </\cf4 \strokec4 h3\cf6 \strokec6 >\cf4 \strokec4 \
           \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-yellow-700"\cf6 \strokec6 >\cf5 \strokec5 Please\cf4 \strokec4  create a swimmer profile before adding times\cf6 \strokec6 .</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >;\cf4 \strokec4 \
  \cf6 \strokec6 \}\cf4 \strokec4 \
  \cf2 \strokec2 return\cf4 \strokec4  \cf6 \strokec6 <\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div initial\cf6 \strokec6 =\{\{\cf4 \strokec4 \
    opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0\cf6 \strokec6 ,\cf4 \strokec4 \
    scale\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.95\cf4 \strokec4 \
  \cf6 \strokec6 \}\}\cf4 \strokec4  animate\cf6 \strokec6 =\{\{\cf4 \strokec4 \
    opacity\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf6 \strokec6 ,\cf4 \strokec4 \
    scale\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 1\cf4 \strokec4 \
  \cf6 \strokec6 \}\}\cf4 \strokec4  transition\cf6 \strokec6 =\{\{\cf4 \strokec4 \
    duration\cf6 \strokec6 :\cf4 \strokec4  \cf9 \strokec9 0.3\cf4 \strokec4 \
  \cf6 \strokec6 \}\}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "max-w-2xl mx-auto"\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "bg-white rounded-2xl shadow-xl p-8 border-2 border-blue-100"\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "flex items-center gap-3 mb-6"\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "p-3 bg-blue-100 rounded-xl"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf5 \strokec5 Plus\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-6 h-6 text-blue-600"\cf4 \strokec4  />\
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 <\cf4 \strokec4 h2 className\cf6 \strokec6 =\cf7 \strokec7 "text-2xl font-bold text-gray-900"\cf6 \strokec6 >\cf5 \strokec5 New\cf4 \strokec4  \cf5 \strokec5 Time\cf6 \strokec6 </\cf4 \strokec4 h2\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\
        \cf6 \strokec6 <\cf4 \strokec4 form onSubmit\cf6 \strokec6 =\{\cf4 \strokec4 handleSubmit\cf6 \strokec6 \}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "space-y-6"\cf6 \strokec6 >\cf4 \strokec4 \
          \
          \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf5 \strokec5 Label\cf4 \strokec4  htmlFor\cf6 \strokec6 =\cf7 \strokec7 "swimmer"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-700 font-semibold mb-2 block"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf5 \strokec5 Swimmer\cf4 \strokec4  \cf6 \strokec6 *\cf4 \strokec4 \
            \cf6 \strokec6 </\cf5 \strokec5 Label\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 select id\cf6 \strokec6 =\cf7 \strokec7 "swimmer"\cf4 \strokec4  required value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 swimmerId\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 e \cf6 \strokec6 =>\cf4 \strokec4  setFormData\cf6 \strokec6 (\{\cf4 \strokec4 \
            \cf6 \strokec6 ...\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4 \
            swimmerId\cf6 \strokec6 :\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\
          \cf6 \strokec6 \})\}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white text-gray-900"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 option value\cf6 \strokec6 =\cf7 \strokec7 ""\cf6 \strokec6 >\cf5 \strokec5 Select\cf4 \strokec4  a \cf5 \strokec5 Swimmer\cf6 \strokec6 </\cf4 \strokec4 option\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 \{\cf4 \strokec4 swimmers\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 (\cf4 \strokec4 s \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 <\cf4 \strokec4 option key\cf6 \strokec6 =\{\cf4 \strokec4 s\cf6 \strokec6 .\cf4 \strokec4 id\cf6 \strokec6 \}\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 s\cf6 \strokec6 .\cf4 \strokec4 id\cf6 \strokec6 \}>\{\cf4 \strokec4 s\cf6 \strokec6 .\cf4 \strokec4 name\cf6 \strokec6 \}</\cf4 \strokec4 option\cf6 \strokec6 >)\}\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 select\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\
          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "grid grid-cols-1 md:grid-cols-3 gap-4"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 Label\cf4 \strokec4  htmlFor\cf6 \strokec6 =\cf7 \strokec7 "distance"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-700 font-semibold mb-2 block"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf5 \strokec5 Distance\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 Label\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 select id\cf6 \strokec6 =\cf7 \strokec7 "distance"\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 distance\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 e \cf6 \strokec6 =>\cf4 \strokec4  setFormData\cf6 \strokec6 (\{\cf4 \strokec4 \
              \cf6 \strokec6 ...\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4 \
              distance\cf6 \strokec6 :\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\
            \cf6 \strokec6 \})\}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white text-gray-900"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 \{\cf5 \strokec5 DISTANCES\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 (\cf4 \strokec4 distance \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 <\cf4 \strokec4 option key\cf6 \strokec6 =\{\cf4 \strokec4 distance\cf6 \strokec6 \}\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 distance\cf6 \strokec6 \}>\{\cf4 \strokec4 distance\cf6 \strokec6 \}</\cf4 \strokec4 option\cf6 \strokec6 >)\}\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 select\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\
            \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 Label\cf4 \strokec4  htmlFor\cf6 \strokec6 =\cf7 \strokec7 "style"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-700 font-semibold mb-2 block"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf5 \strokec5 Style\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 Label\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 select id\cf6 \strokec6 =\cf7 \strokec7 "style"\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 style\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 e \cf6 \strokec6 =>\cf4 \strokec4  setFormData\cf6 \strokec6 (\{\cf4 \strokec4 \
              \cf6 \strokec6 ...\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4 \
              style\cf6 \strokec6 :\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\
            \cf6 \strokec6 \})\}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white text-gray-900"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 \{\cf5 \strokec5 STYLES\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 (\cf4 \strokec4 style \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 <\cf4 \strokec4 option key\cf6 \strokec6 =\{\cf4 \strokec4 style\cf6 \strokec6 \}\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 style\cf6 \strokec6 \}>\{\cf4 \strokec4 style\cf6 \strokec6 \}</\cf4 \strokec4 option\cf6 \strokec6 >)\}\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 select\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\
             \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf5 \strokec5 Label\cf4 \strokec4  htmlFor\cf6 \strokec6 =\cf7 \strokec7 "poolSize"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-700 font-semibold mb-2 flex items-center gap-2"\cf6 \strokec6 >\cf4 \strokec4 \
                   \cf6 \strokec6 <\cf5 \strokec5 Waves\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-4 h-4"\cf4 \strokec4  />\
                   \cf5 \strokec5 Pool\cf4 \strokec4  \cf5 \strokec5 Size\cf4 \strokec4 \
                \cf6 \strokec6 </\cf5 \strokec5 Label\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 select id\cf6 \strokec6 =\cf7 \strokec7 "poolSize"\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 poolSize\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 e \cf6 \strokec6 =>\cf4 \strokec4  setFormData\cf6 \strokec6 (\{\cf4 \strokec4 \
              \cf6 \strokec6 ...\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4 \
              poolSize\cf6 \strokec6 :\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\
            \cf6 \strokec6 \})\}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white text-gray-900"\cf6 \strokec6 >\cf4 \strokec4 \
                   \cf6 \strokec6 \{\cf5 \strokec5 POOL_SIZES\cf6 \strokec6 .\cf4 \strokec4 map\cf6 \strokec6 (\cf4 \strokec4 size \cf6 \strokec6 =>\cf4 \strokec4  \cf6 \strokec6 <\cf4 \strokec4 option key\cf6 \strokec6 =\{\cf4 \strokec4 size\cf6 \strokec6 \}\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 size\cf6 \strokec6 \}>\{\cf4 \strokec4 size\cf6 \strokec6 \}</\cf4 \strokec4 option\cf6 \strokec6 >)\}\cf4 \strokec4 \
                \cf6 \strokec6 </\cf4 \strokec4 select\cf6 \strokec6 >\cf4 \strokec4 \
             \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\
          \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf5 \strokec5 Label\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-700 font-semibold mb-3 flex items-center gap-2"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 Clock\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-4 h-4"\cf4 \strokec4  />\
              \cf5 \strokec5 Time\cf4 \strokec4 \
            \cf6 \strokec6 </\cf5 \strokec5 Label\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "grid grid-cols-3 gap-3"\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 input type\cf6 \strokec6 =\cf7 \strokec7 "number"\cf4 \strokec4  placeholder\cf6 \strokec6 =\cf7 \strokec7 "Min"\cf4 \strokec4  min\cf6 \strokec6 =\cf7 \strokec7 "0"\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 minutes\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 e \cf6 \strokec6 =>\cf4 \strokec4  setFormData\cf6 \strokec6 (\{\cf4 \strokec4 \
                \cf6 \strokec6 ...\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4 \
                minutes\cf6 \strokec6 :\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\
              \cf6 \strokec6 \})\}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-center text-gray-900 placeholder-gray-400"\cf4 \strokec4  />\
                \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-xs text-gray-500 mt-1 text-center"\cf6 \strokec6 >\cf5 \strokec5 Minutes\cf6 \strokec6 </\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 input type\cf6 \strokec6 =\cf7 \strokec7 "number"\cf4 \strokec4  placeholder\cf6 \strokec6 =\cf7 \strokec7 "Sec"\cf4 \strokec4  min\cf6 \strokec6 =\cf7 \strokec7 "0"\cf4 \strokec4  max\cf6 \strokec6 =\cf7 \strokec7 "59"\cf4 \strokec4  required value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 seconds\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 e \cf6 \strokec6 =>\cf4 \strokec4  setFormData\cf6 \strokec6 (\{\cf4 \strokec4 \
                \cf6 \strokec6 ...\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4 \
                seconds\cf6 \strokec6 :\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\
              \cf6 \strokec6 \})\}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-center text-gray-900 placeholder-gray-400"\cf4 \strokec4  />\
                \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-xs text-gray-500 mt-1 text-center"\cf6 \strokec6 >\cf5 \strokec5 Seconds\cf4 \strokec4 *</p\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 input type\cf6 \strokec6 =\cf7 \strokec7 "number"\cf4 \strokec4  placeholder\cf6 \strokec6 =\cf7 \strokec7 "Ms"\cf4 \strokec4  min\cf6 \strokec6 =\cf7 \strokec7 "0"\cf4 \strokec4  max\cf6 \strokec6 =\cf7 \strokec7 "99"\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 milliseconds\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 e \cf6 \strokec6 =>\cf4 \strokec4  setFormData\cf6 \strokec6 (\{\cf4 \strokec4 \
                \cf6 \strokec6 ...\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4 \
                milliseconds\cf6 \strokec6 :\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\
              \cf6 \strokec6 \})\}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-center text-gray-900 placeholder-gray-400"\cf4 \strokec4  />\
                \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-xs text-gray-500 mt-1 text-center"\cf6 \strokec6 >\cf5 \strokec5 Centiseconds\cf6 \strokec6 </\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\
          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "grid grid-cols-2 gap-4"\cf6 \strokec6 >\cf4 \strokec4 \
             \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf5 \strokec5 Label\cf4 \strokec4  htmlFor\cf6 \strokec6 =\cf7 \strokec7 "placement"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-700 font-semibold mb-2 flex items-center gap-2"\cf6 \strokec6 >\cf4 \strokec4 \
                   \cf6 \strokec6 <\cf5 \strokec5 Medal\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-4 h-4"\cf4 \strokec4  />\
                   \cf5 \strokec5 Placement\cf4 \strokec4 \
                \cf6 \strokec6 </\cf5 \strokec5 Label\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "relative"\cf6 \strokec6 >\cf4 \strokec4 \
                   \cf6 \strokec6 <\cf4 \strokec4 input type\cf6 \strokec6 =\cf7 \strokec7 "number"\cf4 \strokec4  id\cf6 \strokec6 =\cf7 \strokec7 "placement"\cf4 \strokec4  min\cf6 \strokec6 =\cf7 \strokec7 "1"\cf4 \strokec4  required value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 placement\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 e \cf6 \strokec6 =>\cf4 \strokec4  setFormData\cf6 \strokec6 (\{\cf4 \strokec4 \
                \cf6 \strokec6 ...\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4 \
                placement\cf6 \strokec6 :\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\
              \cf6 \strokec6 \})\}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white text-gray-900"\cf4 \strokec4  />\
                   \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "absolute right-3 top-3 text-sm font-bold text-blue-600"\cf6 \strokec6 >\cf4 \strokec4 \
                      \cf6 \strokec6 \{\cf4 \strokec4 calculatePoints\cf6 \strokec6 (\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 placement\cf6 \strokec6 )\}\cf4 \strokec4  pts\
                   \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf4 \strokec4 p className\cf6 \strokec6 =\cf7 \strokec7 "text-xs text-gray-500 mt-1"\cf6 \strokec6 >\cf9 \strokec9 1\cf4 \strokec4 st \cf6 \strokec6 =\cf4 \strokec4  \cf9 \strokec9 20\cf4 \strokec4 pts\cf6 \strokec6 ,\cf4 \strokec4  \cf9 \strokec9 2n\cf4 \strokec4 d \cf6 \strokec6 =\cf4 \strokec4  \cf9 \strokec9 19\cf4 \strokec4 pts\cf6 \strokec6 ...</\cf4 \strokec4 p\cf6 \strokec6 >\cf4 \strokec4 \
             \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
             \
             \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
               \cf6 \strokec6 <\cf5 \strokec5 Label\cf4 \strokec4  htmlFor\cf6 \strokec6 =\cf7 \strokec7 "date"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-700 font-semibold mb-2 block"\cf6 \strokec6 >\cf4 \strokec4 \
                 \cf5 \strokec5 Date\cf4 \strokec4 \
               \cf6 \strokec6 </\cf5 \strokec5 Label\cf6 \strokec6 >\cf4 \strokec4 \
               \cf6 \strokec6 <\cf4 \strokec4 input type\cf6 \strokec6 =\cf7 \strokec7 "date"\cf4 \strokec4  id\cf6 \strokec6 =\cf7 \strokec7 "date"\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 date\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 e \cf6 \strokec6 =>\cf4 \strokec4  setFormData\cf6 \strokec6 (\{\cf4 \strokec4 \
              \cf6 \strokec6 ...\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4 \
              date\cf6 \strokec6 :\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\
            \cf6 \strokec6 \})\}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white text-gray-900"\cf4 \strokec4  />\
             \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\
          \cf6 \strokec6 <\cf4 \strokec4 div className\cf6 \strokec6 =\cf7 \strokec7 "space-y-4"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 Label\cf4 \strokec4  htmlFor\cf6 \strokec6 =\cf7 \strokec7 "competition"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-700 font-semibold mb-2 block"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf5 \strokec5 Competition\cf4 \strokec4  \cf5 \strokec5 Name\cf4 \strokec4  \cf6 \strokec6 *\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 Label\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 input type\cf6 \strokec6 =\cf7 \strokec7 "text"\cf4 \strokec4  id\cf6 \strokec6 =\cf7 \strokec7 "competition"\cf4 \strokec4  placeholder\cf6 \strokec6 =\cf7 \strokec7 "e.g., State Championships, Club Meet"\cf4 \strokec4  required value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 competition\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 e \cf6 \strokec6 =>\cf4 \strokec4  setFormData\cf6 \strokec6 (\{\cf4 \strokec4 \
              \cf6 \strokec6 ...\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4 \
              competition\cf6 \strokec6 :\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\
            \cf6 \strokec6 \})\}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-gray-900 placeholder-gray-400"\cf4 \strokec4  />\
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
            \
            \cf6 \strokec6 <\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf5 \strokec5 Label\cf4 \strokec4  htmlFor\cf6 \strokec6 =\cf7 \strokec7 "competitionLocation"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "text-gray-700 font-semibold mb-2 flex items-center gap-2"\cf6 \strokec6 >\cf4 \strokec4 \
                \cf6 \strokec6 <\cf5 \strokec5 MapPin\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-4 h-4"\cf4 \strokec4  />\
                \cf5 \strokec5 Location\cf4 \strokec4 \
              \cf6 \strokec6 </\cf5 \strokec5 Label\cf6 \strokec6 >\cf4 \strokec4 \
              \cf6 \strokec6 <\cf4 \strokec4 input type\cf6 \strokec6 =\cf7 \strokec7 "text"\cf4 \strokec4  id\cf6 \strokec6 =\cf7 \strokec7 "competitionLocation"\cf4 \strokec4  placeholder\cf6 \strokec6 =\cf7 \strokec7 "e.g., Sydney, Australia"\cf4 \strokec4  value\cf6 \strokec6 =\{\cf4 \strokec4 formData\cf6 \strokec6 .\cf4 \strokec4 competitionLocation\cf6 \strokec6 \}\cf4 \strokec4  onChange\cf6 \strokec6 =\{\cf4 \strokec4 e \cf6 \strokec6 =>\cf4 \strokec4  setFormData\cf6 \strokec6 (\{\cf4 \strokec4 \
              \cf6 \strokec6 ...\cf4 \strokec4 formData\cf6 \strokec6 ,\cf4 \strokec4 \
              competitionLocation\cf6 \strokec6 :\cf4 \strokec4  e\cf6 \strokec6 .\cf4 \strokec4 target\cf6 \strokec6 .\cf4 \strokec4 value\
            \cf6 \strokec6 \})\}\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-gray-900 placeholder-gray-400"\cf4 \strokec4  />\
            \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
          \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
\
          \cf6 \strokec6 <\cf5 \strokec5 Button\cf4 \strokec4  type\cf6 \strokec6 =\cf7 \strokec7 "submit"\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-full bg-blue-600 hover:bg-blue-700 text-white py-6 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all"\cf6 \strokec6 >\cf4 \strokec4 \
            \cf6 \strokec6 <\cf5 \strokec5 Plus\cf4 \strokec4  className\cf6 \strokec6 =\cf7 \strokec7 "w-5 h-5 mr-2"\cf4 \strokec4  />\
            \cf5 \strokec5 Log\cf4 \strokec4  \cf5 \strokec5 Time\cf4 \strokec4 \
          \cf6 \strokec6 </\cf5 \strokec5 Button\cf6 \strokec6 >\cf4 \strokec4 \
        \cf6 \strokec6 </\cf4 \strokec4 form\cf6 \strokec6 >\cf4 \strokec4 \
      \cf6 \strokec6 </\cf4 \strokec4 div\cf6 \strokec6 >\cf4 \strokec4 \
    \cf6 \strokec6 </\cf4 \strokec4 motion\cf6 \strokec6 .\cf4 \strokec4 div\cf6 \strokec6 >;\cf4 \strokec4 \
\cf6 \strokec6 \};\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 export\cf4 \strokec4  \cf2 \strokec2 default\cf4 \strokec4  \cf5 \strokec5 AddTimeForm\cf6 \strokec6 ;\cf4 \strokec4 \
}
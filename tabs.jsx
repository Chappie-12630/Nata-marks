{\rtf1\ansi\ansicpg1252\cocoartf2580
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red70\green137\blue204;\red22\green23\blue24;\red202\green202\blue202;
\red54\green192\blue160;\red194\green126\blue101;\red212\green212\blue212;}
{\*\expandedcolortbl;;\cssrgb\c33725\c61176\c83922;\cssrgb\c11373\c11765\c12549;\cssrgb\c83137\c83137\c83137;
\cssrgb\c23922\c78824\c69020;\cssrgb\c80784\c56863\c47059;\cssrgb\c86275\c86275\c86275;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\sl420\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 React\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 "react"\cf7 \strokec7 ;\cf4 \cb1 \strokec4 \
\cf2 \cb3 \strokec2 import\cf4 \strokec4  \cf7 \strokec7 *\cf4 \strokec4  as \cf5 \strokec5 TabsPrimitive\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 "@radix-ui/react-tabs"\cf7 \strokec7 ;\cf4 \cb1 \strokec4 \
\cf2 \cb3 \strokec2 import\cf4 \strokec4  \cf7 \strokec7 \{\cf4 \strokec4  cn \cf7 \strokec7 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 "@/lib/utils"\cf7 \strokec7 ;\cf4 \cb1 \strokec4 \
\
\cf2 \cb3 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 Tabs\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 TabsPrimitive\cf7 \strokec7 .\cf5 \strokec5 Root\cf7 \strokec7 ;\cf4 \cb1 \strokec4 \
\
\cf2 \cb3 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 TabsList\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 React\cf7 \strokec7 .\cf4 \strokec4 forwardRef\cf7 \strokec7 ((\{\cf4 \strokec4  className\cf7 \strokec7 ,\cf4 \strokec4  \cf7 \strokec7 ...\cf4 \strokec4 props \cf7 \strokec7 \},\cf4 \strokec4  ref\cf7 \strokec7 )\cf4 \strokec4  \cf7 \strokec7 =>\cf4 \strokec4  \cf7 \strokec7 (\cf4 \cb1 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf4 \cb3   \cf7 \strokec7 <\cf5 \strokec5 TabsPrimitive\cf7 \strokec7 .\cf5 \strokec5 List\cf4 \cb1 \strokec4 \
\cb3     ref\cf7 \strokec7 =\{\cf4 \strokec4 ref\cf7 \strokec7 \}\cf4 \cb1 \strokec4 \
\cb3     className\cf7 \strokec7 =\{\cf4 \strokec4 cn\cf7 \strokec7 (\cf4 \cb1 \strokec4 \
\cb3       \cf6 \strokec6 "inline-flex h-10 items-center justify-center rounded-md bg-slate-100 p-1 text-slate-500"\cf7 \strokec7 ,\cf4 \cb1 \strokec4 \
\cb3       className\cb1 \
\cb3     \cf7 \strokec7 )\}\cf4 \cb1 \strokec4 \
\cb3     \cf7 \strokec7 \{...\cf4 \strokec4 props\cf7 \strokec7 \}\cf4 \cb1 \strokec4 \
\cb3   />\cb1 \
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \cb3 \strokec7 ));\cf4 \cb1 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \cb3 \strokec5 TabsList\cf7 \strokec7 .\cf4 \strokec4 displayName \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 TabsPrimitive\cf7 \strokec7 .\cf5 \strokec5 List\cf7 \strokec7 .\cf4 \strokec4 displayName\cf7 \strokec7 ;\cf4 \cb1 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \cb3 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 TabsTrigger\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 React\cf7 \strokec7 .\cf4 \strokec4 forwardRef\cf7 \strokec7 ((\{\cf4 \strokec4  className\cf7 \strokec7 ,\cf4 \strokec4  \cf7 \strokec7 ...\cf4 \strokec4 props \cf7 \strokec7 \},\cf4 \strokec4  ref\cf7 \strokec7 )\cf4 \strokec4  \cf7 \strokec7 =>\cf4 \strokec4  \cf7 \strokec7 (\cf4 \cb1 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf4 \cb3   \cf7 \strokec7 <\cf5 \strokec5 TabsPrimitive\cf7 \strokec7 .\cf5 \strokec5 Trigger\cf4 \cb1 \strokec4 \
\cb3     ref\cf7 \strokec7 =\{\cf4 \strokec4 ref\cf7 \strokec7 \}\cf4 \cb1 \strokec4 \
\cb3     className\cf7 \strokec7 =\{\cf4 \strokec4 cn\cf7 \strokec7 (\cf4 \cb1 \strokec4 \
\cb3       \cf6 \strokec6 "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-white data-[state=active]:text-slate-950 data-[state=active]:shadow-sm"\cf7 \strokec7 ,\cf4 \cb1 \strokec4 \
\cb3       className\cb1 \
\cb3     \cf7 \strokec7 )\}\cf4 \cb1 \strokec4 \
\cb3     \cf7 \strokec7 \{...\cf4 \strokec4 props\cf7 \strokec7 \}\cf4 \cb1 \strokec4 \
\cb3   />\cb1 \
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \cb3 \strokec7 ));\cf4 \cb1 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \cb3 \strokec5 TabsTrigger\cf7 \strokec7 .\cf4 \strokec4 displayName \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 TabsPrimitive\cf7 \strokec7 .\cf5 \strokec5 Trigger\cf7 \strokec7 .\cf4 \strokec4 displayName\cf7 \strokec7 ;\cf4 \cb1 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \cb3 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 TabsContent\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 React\cf7 \strokec7 .\cf4 \strokec4 forwardRef\cf7 \strokec7 ((\{\cf4 \strokec4  className\cf7 \strokec7 ,\cf4 \strokec4  \cf7 \strokec7 ...\cf4 \strokec4 props \cf7 \strokec7 \},\cf4 \strokec4  ref\cf7 \strokec7 )\cf4 \strokec4  \cf7 \strokec7 =>\cf4 \strokec4  \cf7 \strokec7 (\cf4 \cb1 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf4 \cb3   \cf7 \strokec7 <\cf5 \strokec5 TabsPrimitive\cf7 \strokec7 .\cf5 \strokec5 Content\cf4 \cb1 \strokec4 \
\cb3     ref\cf7 \strokec7 =\{\cf4 \strokec4 ref\cf7 \strokec7 \}\cf4 \cb1 \strokec4 \
\cb3     className\cf7 \strokec7 =\{\cf4 \strokec4 cn\cf7 \strokec7 (\cf4 \cb1 \strokec4 \
\cb3       \cf6 \strokec6 "mt-2 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"\cf7 \strokec7 ,\cf4 \cb1 \strokec4 \
\cb3       className\cb1 \
\cb3     \cf7 \strokec7 )\}\cf4 \cb1 \strokec4 \
\cb3     \cf7 \strokec7 \{...\cf4 \strokec4 props\cf7 \strokec7 \}\cf4 \cb1 \strokec4 \
\cb3   />\cb1 \
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \cb3 \strokec7 ));\cf4 \cb1 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \cb3 \strokec5 TabsContent\cf7 \strokec7 .\cf4 \strokec4 displayName \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 TabsPrimitive\cf7 \strokec7 .\cf5 \strokec5 Content\cf7 \strokec7 .\cf4 \strokec4 displayName\cf7 \strokec7 ;\cf4 \cb1 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \cb3 \strokec2 export\cf4 \strokec4  \cf7 \strokec7 \{\cf4 \strokec4  \cf5 \strokec5 Tabs\cf7 \strokec7 ,\cf4 \strokec4  \cf5 \strokec5 TabsList\cf7 \strokec7 ,\cf4 \strokec4  \cf5 \strokec5 TabsTrigger\cf7 \strokec7 ,\cf4 \strokec4  \cf5 \strokec5 TabsContent\cf4 \strokec4  \cf7 \strokec7 \};\cf4 \cb1 \strokec4 \
}
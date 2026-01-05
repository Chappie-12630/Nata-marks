{\rtf1\ansi\ansicpg1252\cocoartf2580
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red71\green137\blue205;\red255\green255\blue255;\red202\green202\blue202;
\red54\green192\blue160;\red194\green126\blue101;\red212\green212\blue212;\red202\green202\blue202;}
{\*\expandedcolortbl;;\cssrgb\c33936\c61427\c84130;\cssrgb\c100000\c100000\c100000;\cssrgb\c83229\c83229\c83125;
\cssrgb\c23956\c78894\c69047;\cssrgb\c80778\c56830\c46925;\cssrgb\c86370\c86370\c86262;\cssrgb\c83137\c83137\c83137;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\sl420\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf4 \strokec4  \cf5 \strokec5 React\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 "react"\cf7 \strokec7 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf7 \strokec7 *\cf4 \strokec4  as \cf5 \strokec5 AlertDialogPrimitive\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 "@radix-ui/react-alert-dialog"\cf7 \strokec7 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf7 \strokec7 \{\cf4 \strokec4  cn \cf7 \strokec7 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 "@/lib/utils"\cf7 \strokec7 ;\cf4 \strokec4 \
\cf2 \strokec2 import\cf4 \strokec4  \cf7 \strokec7 \{\cf4 \strokec4  buttonVariants \cf7 \strokec7 \}\cf4 \strokec4  \cf2 \strokec2 from\cf4 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf7 \strokec7 ;\cf4 \strokec4 \
\
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 AlertDialog\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Root\cf7 \strokec7 ;\cf4 \strokec4 \
\
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 AlertDialogTrigger\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Trigger\cf7 \strokec7 ;\cf4 \strokec4 \
\
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 AlertDialogPortal\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Portal\cf7 \strokec7 ;\cf4 \strokec4 \
\
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 AlertDialogOverlay\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 React\cf7 \strokec7 .\cf4 \strokec4 forwardRef\cf7 \strokec7 ((\{\cf4 \strokec4  className\cf7 \strokec7 ,\cf4 \strokec4  \cf7 \strokec7 ...\cf4 \strokec4 props \cf7 \strokec7 \},\cf4 \strokec4  ref\cf7 \strokec7 )\cf4 \strokec4  \cf7 \strokec7 =>\cf4 \strokec4  \cf7 \strokec7 (\cf4 \strokec4 \
  \cf7 \strokec7 <\cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Overlay\cf4 \strokec4 \
    className\cf7 \strokec7 =\{\cf4 \strokec4 cn\cf7 \strokec7 (\cf4 \strokec4 \
      \cf6 \strokec6 "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"\cf7 \strokec7 ,\cf4 \strokec4 \
      className\
    \cf7 \strokec7 )\}\cf4 \strokec4 \
    \cf7 \strokec7 \{...\cf4 \strokec4 props\cf7 \strokec7 \}\cf4 \strokec4 \
    ref\cf7 \strokec7 =\{\cf4 \strokec4 ref\cf7 \strokec7 \}\cf4 \strokec4 \
  />\
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 ));\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 AlertDialogOverlay\cf7 \strokec7 .\cf4 \strokec4 displayName \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Overlay\cf7 \strokec7 .\cf4 \strokec4 displayName\cf7 \strokec7 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 AlertDialogContent\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 React\cf7 \strokec7 .\cf4 \strokec4 forwardRef\cf7 \strokec7 ((\{\cf4 \strokec4  className\cf7 \strokec7 ,\cf4 \strokec4  \cf7 \strokec7 ...\cf4 \strokec4 props \cf7 \strokec7 \},\cf4 \strokec4  ref\cf7 \strokec7 )\cf4 \strokec4  \cf7 \strokec7 =>\cf4 \strokec4  \cf7 \strokec7 (\cf4 \strokec4 \
  \cf7 \strokec7 <\cf5 \strokec5 AlertDialogPortal\cf7 \strokec7 >\cf4 \strokec4 \
    \cf7 \strokec7 <\cf5 \strokec5 AlertDialogOverlay\cf4 \strokec4  />\
    \cf7 \strokec7 <\cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Content\cf4 \strokec4 \
      ref\cf7 \strokec7 =\{\cf4 \strokec4 ref\cf7 \strokec7 \}\cf4 \strokec4 \
      className\cf7 \strokec7 =\{\cf4 \strokec4 cn\cf7 \strokec7 (\cf4 \strokec4 \
        \cf6 \strokec6 "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-slate-200 bg-white p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg"\cf7 \strokec7 ,\cf4 \strokec4 \
        className\
      \cf7 \strokec7 )\}\cf4 \strokec4 \
      \cf7 \strokec7 \{...\cf4 \strokec4 props\cf7 \strokec7 \}\cf4 \strokec4 \
    />\
  \cf7 \strokec7 </\cf5 \strokec5 AlertDialogPortal\cf7 \strokec7 >\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 ));\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 AlertDialogContent\cf7 \strokec7 .\cf4 \strokec4 displayName \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Content\cf7 \strokec7 .\cf4 \strokec4 displayName\cf7 \strokec7 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 AlertDialogHeader\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf7 \strokec7 (\{\cf4 \strokec4  className\cf7 \strokec7 ,\cf4 \strokec4  \cf7 \strokec7 ...\cf4 \strokec4 props \cf7 \strokec7 \})\cf4 \strokec4  \cf7 \strokec7 =>\cf4 \strokec4  \cf7 \strokec7 (\cf4 \strokec4 \
  \cf7 \strokec7 <\cf4 \strokec4 div\
    className\cf7 \strokec7 =\{\cf4 \strokec4 cn\cf7 \strokec7 (\cf6 \strokec6 "flex flex-col space-y-2 text-center sm:text-left"\cf7 \strokec7 ,\cf4 \strokec4  className\cf7 \strokec7 )\}\cf4 \strokec4 \
    \cf7 \strokec7 \{...\cf4 \strokec4 props\cf7 \strokec7 \}\cf4 \strokec4 \
  />\
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 );\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 AlertDialogHeader\cf7 \strokec7 .\cf4 \strokec4 displayName \cf7 \strokec7 =\cf4 \strokec4  \cf6 \strokec6 "AlertDialogHeader"\cf7 \strokec7 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 AlertDialogFooter\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf7 \strokec7 (\{\cf4 \strokec4  className\cf7 \strokec7 ,\cf4 \strokec4  \cf7 \strokec7 ...\cf4 \strokec4 props \cf7 \strokec7 \})\cf4 \strokec4  \cf7 \strokec7 =>\cf4 \strokec4  \cf7 \strokec7 (\cf4 \strokec4 \
  \cf7 \strokec7 <\cf4 \strokec4 div\
    className\cf7 \strokec7 =\{\cf4 \strokec4 cn\cf7 \strokec7 (\cf6 \strokec6 "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2"\cf7 \strokec7 ,\cf4 \strokec4  className\cf7 \strokec7 )\}\cf4 \strokec4 \
    \cf7 \strokec7 \{...\cf4 \strokec4 props\cf7 \strokec7 \}\cf4 \strokec4 \
  />\
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 );\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 AlertDialogFooter\cf7 \strokec7 .\cf4 \strokec4 displayName \cf7 \strokec7 =\cf4 \strokec4  \cf6 \strokec6 "AlertDialogFooter"\cf7 \strokec7 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 AlertDialogTitle\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 React\cf7 \strokec7 .\cf4 \strokec4 forwardRef\cf7 \strokec7 ((\{\cf4 \strokec4  className\cf7 \strokec7 ,\cf4 \strokec4  \cf7 \strokec7 ...\cf4 \strokec4 props \cf7 \strokec7 \},\cf4 \strokec4  ref\cf7 \strokec7 )\cf4 \strokec4  \cf7 \strokec7 =>\cf4 \strokec4  \cf7 \strokec7 (\cf4 \strokec4 \
  \cf7 \strokec7 <\cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Title\cf4 \strokec4 \
    ref\cf7 \strokec7 =\{\cf4 \strokec4 ref\cf7 \strokec7 \}\cf4 \strokec4 \
    className\cf7 \strokec7 =\{\cf4 \strokec4 cn\cf7 \strokec7 (\cf6 \strokec6 "text-lg font-semibold"\cf7 \strokec7 ,\cf4 \strokec4  className\cf7 \strokec7 )\}\cf4 \strokec4 \
    \cf7 \strokec7 \{...\cf4 \strokec4 props\cf7 \strokec7 \}\cf4 \strokec4 \
  />\
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 ));\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 AlertDialogTitle\cf7 \strokec7 .\cf4 \strokec4 displayName \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Title\cf7 \strokec7 .\cf4 \strokec4 displayName\cf7 \strokec7 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 AlertDialogDescription\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 React\cf7 \strokec7 .\cf4 \strokec4 forwardRef\cf7 \strokec7 ((\{\cf4 \strokec4  className\cf7 \strokec7 ,\cf4 \strokec4  \cf7 \strokec7 ...\cf4 \strokec4 props \cf7 \strokec7 \},\cf4 \strokec4  ref\cf7 \strokec7 )\cf4 \strokec4  \cf7 \strokec7 =>\cf4 \strokec4  \cf7 \strokec7 (\cf4 \strokec4 \
  \cf7 \strokec7 <\cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Description\cf4 \strokec4 \
    ref\cf7 \strokec7 =\{\cf4 \strokec4 ref\cf7 \strokec7 \}\cf4 \strokec4 \
    className\cf7 \strokec7 =\{\cf4 \strokec4 cn\cf7 \strokec7 (\cf6 \strokec6 "text-sm text-slate-500"\cf7 \strokec7 ,\cf4 \strokec4  className\cf7 \strokec7 )\}\cf4 \strokec4 \
    \cf7 \strokec7 \{...\cf4 \strokec4 props\cf7 \strokec7 \}\cf4 \strokec4 \
  />\
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 ));\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 AlertDialogDescription\cf7 \strokec7 .\cf4 \strokec4 displayName \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Description\cf7 \strokec7 .\cf4 \strokec4 displayName\cf7 \strokec7 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 AlertDialogAction\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 React\cf7 \strokec7 .\cf4 \strokec4 forwardRef\cf7 \strokec7 ((\{\cf4 \strokec4  className\cf7 \strokec7 ,\cf4 \strokec4  \cf7 \strokec7 ...\cf4 \strokec4 props \cf7 \strokec7 \},\cf4 \strokec4  ref\cf7 \strokec7 )\cf4 \strokec4  \cf7 \strokec7 =>\cf4 \strokec4  \cf7 \strokec7 (\cf4 \strokec4 \
  \cf7 \strokec7 <\cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Action\cf4 \strokec4 \
    ref\cf7 \strokec7 =\{\cf4 \strokec4 ref\cf7 \strokec7 \}\cf4 \strokec4 \
    className\cf7 \strokec7 =\{\cf4 \strokec4 cn\cf7 \strokec7 (\cf4 \strokec4 buttonVariants\cf7 \strokec7 (),\cf4 \strokec4  className\cf7 \strokec7 )\}\cf4 \strokec4 \
    \cf7 \strokec7 \{...\cf4 \strokec4 props\cf7 \strokec7 \}\cf4 \strokec4 \
  />\
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 ));\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 AlertDialogAction\cf7 \strokec7 .\cf4 \strokec4 displayName \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Action\cf7 \strokec7 .\cf4 \strokec4 displayName\cf7 \strokec7 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 AlertDialogCancel\cf4 \strokec4  \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 React\cf7 \strokec7 .\cf4 \strokec4 forwardRef\cf7 \strokec7 ((\{\cf4 \strokec4  className\cf7 \strokec7 ,\cf4 \strokec4  \cf7 \strokec7 ...\cf4 \strokec4 props \cf7 \strokec7 \},\cf4 \strokec4  ref\cf7 \strokec7 )\cf4 \strokec4  \cf7 \strokec7 =>\cf4 \strokec4  \cf7 \strokec7 (\cf4 \strokec4 \
  \cf7 \strokec7 <\cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Cancel\cf4 \strokec4 \
    ref\cf7 \strokec7 =\{\cf4 \strokec4 ref\cf7 \strokec7 \}\cf4 \strokec4 \
    className\cf7 \strokec7 =\{\cf4 \strokec4 cn\cf7 \strokec7 (\cf4 \strokec4 buttonVariants\cf7 \strokec7 (\{\cf4 \strokec4  variant\cf7 \strokec7 :\cf4 \strokec4  \cf6 \strokec6 "outline"\cf4 \strokec4  \cf7 \strokec7 \}),\cf4 \strokec4  \cf6 \strokec6 "mt-2 sm:mt-0"\cf7 \strokec7 ,\cf4 \strokec4  className\cf7 \strokec7 )\}\cf4 \strokec4 \
    \cf7 \strokec7 \{...\cf4 \strokec4 props\cf7 \strokec7 \}\cf4 \strokec4 \
  />\
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 ));\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf5 \strokec5 AlertDialogCancel\cf7 \strokec7 .\cf4 \strokec4 displayName \cf7 \strokec7 =\cf4 \strokec4  \cf5 \strokec5 AlertDialogPrimitive\cf7 \strokec7 .\cf5 \strokec5 Cancel\cf7 \strokec7 .\cf4 \strokec4 displayName\cf7 \strokec7 ;\cf4 \strokec4 \
\
\pard\pardeftab720\sl420\partightenfactor0
\cf2 \strokec2 export\cf4 \strokec4  \cf7 \strokec7 \{\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialog\cf7 \strokec7 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogPortal\cf7 \strokec7 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogOverlay\cf7 \strokec7 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogTrigger\cf7 \strokec7 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogContent\cf7 \strokec7 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogHeader\cf7 \strokec7 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogFooter\cf7 \strokec7 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogTitle\cf7 \strokec7 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogDescription\cf7 \strokec7 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogAction\cf7 \strokec7 ,\cf4 \strokec4 \
  \cf5 \strokec5 AlertDialogCancel\cf7 \strokec7 ,\cf4 \strokec4 \
\pard\pardeftab720\sl420\partightenfactor0
\cf7 \strokec7 \};\cf8 \cb1 \strokec8 \
}
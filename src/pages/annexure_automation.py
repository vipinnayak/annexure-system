import pandas as pd
from tkinter import Tk, filedialog, messagebox
import os

# Hide main tkinter window
Tk().withdraw()

# ===============================
# FILE CHOOSE DIALOG
# ===============================
file_path = filedialog.askopenfilename(
    title="Select Raw Stock Excel File",
    filetypes=[("Excel Files", "*.xlsx *.xls")]
)

if not file_path:
    messagebox.showerror("Error", "No file selected")
    exit()

try:
    # ===============================
    # READ RAW EXCEL
    # ===============================
    df = pd.read_excel(file_path)

    annexure = pd.DataFrame()

    annexure["Item Class"] = df.iloc[:, 0]
    annexure["Item Code"] = df.iloc[:, 1]
    annexure["Item Name"] = df.iloc[:, 2]
    annexure["UOM"] = df.iloc[:, 3]

    annexure["Opening Qty"] = 0
    annexure["Opening Value"] = 0

    annexure["Qty Received"] = df.iloc[:, 6].apply(
        lambda x: "" if x == 0 else x
    )

    annexure["Value Received"] = df.iloc[:, 7]

    annexure["Qty Issued"] = 0

    annexure["Closing Qty"] = df.iloc[:, 9].apply(
        lambda x: "" if x == 0 else x
    )

    # ===============================
    # SAVE ANNEXURE
    # ===============================
    save_path = filedialog.asksaveasfilename(
        title="Save Annexure Excel",
        defaultextension=".xlsx",
        filetypes=[("Excel Files", "*.xlsx")]
    )

    if save_path:
        annexure.to_excel(save_path, index=False)
        messagebox.showinfo("Success", "Annexure generated successfully ✅")
    else:
        messagebox.showwarning("Cancelled", "Save operation cancelled")

except Exception as e:
    messagebox.showerror("Error", str(e))

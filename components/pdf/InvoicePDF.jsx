import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
  Image,
  Link,
} from "@react-pdf/renderer";

import dayjs from "dayjs";

Font.register({
  family: "Bangla",
  src: "/font/KohinoorBangla-Regular.otf",
});

const styles = StyleSheet.create({
  page: {
    paddingTop: 20,
    paddingHorizontal: 40,
    fontSize: 10,
    fontFamily: "Bangla",
  },

  header: {
    alignItems: "center",
    marginBottom: 20,
  },

  logo: {
    width: 100,
    height: 60,
    marginBottom: 8,
  },

  title: {
    fontSize: 20,
    fontFamily: "Bangla",
  },

  subtext: {
    fontSize: 9,
    marginTop: 2,
    fontFamily: "Bangla",
  },

  section: {
    marginBottom: 15,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  label: {
    fontWeight: 700,
  },

  table: {
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f3f4f6",
    borderBottomWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 6,
  },

  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#eee",
    paddingVertical: 6,
  },

  cell: {
    paddingHorizontal: 4,
    fontSize: 9,
    fontFamily: "Bangla",
  },

  sl: { width: "8%" },

  name: {
    width: "42%",
    fontFamily: "Bangla",
  },

  qty: { width: "15%" },

  price: { width: "15%" },

  total: { width: "20%" },

  totals: {
    marginTop: 20,
    width: "40%",
    alignSelf: "flex-end",
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  bottomBorder: { borderBottomWidth: 1, paddingBottom: 4, marginBottom: 6 },

  footer: {
    position: "absolute",
    bottom: 20,
    left: 40,
    right: 40,
    textAlign: "center",
    fontSize: 9,
    fontFamily: "Bangla",
  },
});

export const InvoicePDF = ({ data }) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* HEADER */}
        <View style={styles.header}>
          <Image alt="Bookmark logo" style={styles.logo} src="/default/logo.png" />
        </View>

        {/* CUSTOMER */}
        <View style={[styles.section, styles.rowBetween]}>
          <View style={{ width: "60%" }}>
            <Text>
              <Text style={styles.label}>কাস্টমার:</Text> {data?.readername}
            </Text>

            <Text>
              <Text style={styles.label}>ফোন:</Text> {data?.address?.phone}
            </Text>

            <Text wrap>
              <Text wrap style={styles.label}>
                ঠিকানা:
              </Text>{" "}
              {data?.address?.address}
            </Text>
          </View>

          <View>
            <Text>
              <Text style={styles.label}>অর্ডার আইডি:</Text>{" "}
              {data?.orderId || data?._id}
            </Text>

            <Text>
              <Text style={styles.label}>তারিখ:</Text>{" "}
              {dayjs(data?.createdAt).format("DD MMM YYYY")}
            </Text>

            <Text>
              <Text style={styles.label}>পেমেন্ট:</Text> {data?.paymentMode}
            </Text>
          </View>
        </View>

        {/* TABLE */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.cell, styles.sl]}>ক্র.</Text>

            <Text style={[styles.cell, styles.name]}>বইয়ের নাম</Text>

            <Text style={[styles.cell, styles.qty]}>পরিমাণ</Text>

            <Text style={[styles.cell, styles.price]}>মূল্য</Text>

            <Text style={[styles.cell, styles.total]}>মোট</Text>
          </View>

          {data?.products?.map((item, index) => (
            <View style={styles.tableRow} key={index}>
              <Text style={[styles.cell, styles.sl]}>{index + 1}</Text>

              <Text style={[styles.cell, styles.name]}>
                {item?.productName}
              </Text>

              <Text style={[styles.cell, styles.qty]}>{item?.quantity}</Text>

              <Text style={[styles.cell, styles.price]}>Tk. {item?.price}</Text>

              <Text style={[styles.cell, styles.total]}>
                Tk. {item?.price * item?.quantity}
              </Text>
            </View>
          ))}
        </View>

        {/* TOTALS */}
        <View style={styles.totals}>
          <View style={styles.totalRow}>
            <Text>সাবটোটাল</Text>
            <Text>Tk. {data?.amount}</Text>
          </View>

          <View style={[styles.totalRow, styles.bottomBorder]}>
            <Text>ডেলিভারি</Text>
            <Text>Tk. {data?.shippingcharge || 0}</Text>
          </View>

          <View style={styles.totalRow}>
            <Text>মোট</Text>
            <Text>Tk. {data?.amount}</Text>
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer} fixed>
          <Text>
            Developed by <Link src="https://softbin.com.bd">Softbin</Link>
          </Text>
        </View>
      </Page>
    </Document>
  );
};

export default InvoicePDF;

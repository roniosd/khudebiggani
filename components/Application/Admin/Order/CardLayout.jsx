import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const CardLayout = ({ title, children, subtitle }) => {
  return (
    <Card className={'lg:px-0'} >
      <CardHeader className={"flex justify-between flex-col lg:flex-row gap-4"}>
        <CardTitle>{title}</CardTitle>
        <CardTitle>{subtitle}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">{children}</CardContent>
    </Card>
  );
};

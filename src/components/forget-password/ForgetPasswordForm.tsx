import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useDispatch } from "react-redux";
import { setForgotPasswordData } from "@/store/verificationSlice";
import {
  ForgotPasswordBody,
  ForgotPasswordFormData,
} from "@/validation/authSchema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { handleErrorApi } from "@/lib/utils";
import { persistor } from "@/store/store";
import { useAuth } from "@/hooks/use-auth";

const ForgotPasswordForm = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { actions } = useAuth();
  const { forgotPassword } = actions;
  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(ForgotPasswordBody),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      const response = await forgotPassword.async(data);
      console.log("Forgot Password Response:", response);
      dispatch(
        setForgotPasswordData({
          userId: response.data.userId,
          email: data.email,
          codeTime: Date.now(),
        })
      );
      if (persistor) await persistor.flush();
      navigate("/reset-password");

      toast({
        title: "Recovery Code Sent",
        description: "Please check your email for 6-digit verification code",
      });
    } catch (error) {
      handleErrorApi(error);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="your.email@example.com"
                  className="focus:ring-gray-400 focus:border-gray-400 block w-full sm:text-sm rounded-md border-gray-300"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full bg-gray-900 hover:bg-gray-800 text-white"
          disabled={forgotPassword.isLoading}
        >
          {forgotPassword.isLoading ? "Sending..." : "Send Reset Instructions"}
        </Button>

        <div className="text-center pt-4 border-t border-gray-100">
          <Link
            to="/signin"
            className="text-gray-600 hover:text-gray-800 underline text-sm"
          >
            Back
          </Link>
        </div>
      </form>
    </Form>
  );
};

export default ForgotPasswordForm;
